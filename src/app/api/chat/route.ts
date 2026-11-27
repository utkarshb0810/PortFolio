import { GoogleGenerativeAI } from "@google/generative-ai";
import { chatSystemPrompt } from "@/data/chatKnowledge";
import { checkChatRateLimit } from "@/lib/chatRateLimit";
import { chatSchema } from "@/lib/validations";

export const maxDuration = 30;

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "Chat is not configured. Add GEMINI_API_KEY to .env." },
        { status: 503 },
      );
    }

    const limit = checkChatRateLimit(clientIp(request));
    if (!limit.ok) {
      return Response.json(
        { error: `Rate limit hit. Try again in ~${limit.retryAfterSec}s.` },
        { status: 429 },
      );
    }

    const body = await request.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Invalid input";
      return Response.json({ error: message }, { status: 400 });
    }

    const latest = parsed.data.messages[parsed.data.messages.length - 1];
    if (!latest || latest.role !== "user") {
      return Response.json({ error: "Last message must be from the user." }, { status: 400 });
    }

    // Prefer a fast flash model; override with GEMINI_MODEL in .env
    const preferred = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const fallbacks = [preferred, "gemini-2.5-flash", "gemini-3.8-flash", "gemini-flash-latest"];
    const modelCandidates = [...new Set(fallbacks)];

    const genAI = new GoogleGenerativeAI(apiKey);

    // Keep only the last few turns for speed
    const recent = parsed.data.messages.slice(-6);
    const history = recent.slice(0, -1).map((message) => ({
      role: message.role === "assistant" ? ("model" as const) : ("user" as const),
      parts: [{ text: message.content }],
    }));
    const safeHistory =
      history.length > 0 && history[0]?.role === "model" ? history.slice(1) : history;

    let streamResult: { stream: AsyncIterable<{ text: () => string }> } | null = null;
    let lastError: unknown;

    for (const modelName of modelCandidates) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: chatSystemPrompt,
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 220,
          },
        });
        const chat = model.startChat({ history: safeHistory });
        streamResult = await chat.sendMessageStream(latest.content, {
          timeout: 20_000,
          signal: request.signal,
        });
        break;
      } catch (error) {
        lastError = error;
        const message = error instanceof Error ? error.message : String(error);
        // Try next candidate on missing/unavailable models
        if (!/404|not found|no longer available|not supported/i.test(message)) {
          throw error;
        }
      }
    }

    if (!streamResult) {
      throw lastError ?? new Error("No Gemini model available");
    }

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of streamResult.stream) {
            if (request.signal.aborted) break;
            const text = chunk.text();
            if (text) controller.enqueue(encoder.encode(text));
          }
          controller.close();
        } catch (error) {
          if (!request.signal.aborted) {
            console.error("chat stream error", error);
            controller.error(error);
          } else {
            controller.close();
          }
        }
      },
      cancel() {
        // client aborted
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Chat-Remaining": String(limit.remaining),
      },
    });
  } catch (error) {
    console.error("chat error", error);
    return Response.json(
      { error: "Chat failed. Check your Gemini API key / model and try again." },
      { status: 500 },
    );
  }
}
