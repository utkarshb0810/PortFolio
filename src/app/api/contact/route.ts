import { NextResponse } from "next/server";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Invalid input";
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const { name, email, message } = parsed.data;

    await prisma.contactMessage.create({
      data: { name, email, message },
    });

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.RESEND_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

    if (apiKey && to) {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n— ${name} <${email}>`,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("contact error", error);
    return NextResponse.json(
      { error: "Could not send message. Is the database running?" },
      { status: 500 },
    );
  }
}
