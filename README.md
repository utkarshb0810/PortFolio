# Utkarsh Barnawal — SDE-1 Portfolio

Next.js full-stack portfolio with Framer Motion, contact form, and an admin CMS for projects.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS
- Framer Motion
- PostgreSQL + Prisma
- Auth.js (Credentials) for `/admin`
- Resend (optional) for contact email notifications

## Setup

1. Copy env and install:

```bash
cp .env.example .env
npm install
```

2. Ensure PostgreSQL is running and `DATABASE_URL` in `.env` points at it. Local defaults:

```
postgresql://portfolio:portfolio@localhost:5432/portfolio?schema=public
```

Or start Docker Postgres:

```bash
docker compose up -d
```

3. Push schema + seed admin + sample projects:

```bash
npx prisma db push
npm run db:seed
```

4. Run:

```bash
npm run dev
```

- Site: [http://localhost:3000](http://localhost:3000)
- Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

Default admin (change in `.env` before seeding):

- Email: `admin@utkarsh.dev`
- Password: `changeme123`

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run db:push` | Sync Prisma schema |
| `npm run db:seed` | Seed admin + Intervio/TaskEase |
| `npm run db:studio` | Prisma Studio |

## Env

| Variable | Required | Notes |
|----------|----------|-------|
| `DATABASE_URL` | yes | Postgres connection |
| `AUTH_SECRET` | yes | `openssl rand -base64 32` |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | yes | Used by seed |
| `CONTACT_TO_EMAIL` | for email | Inbox destination |
| `RESEND_API_KEY` | optional | Without it, messages still save to DB |
| `RESEND_FROM_EMAIL` | optional | Resend from address |

Update social URLs in `src/data/site.ts`. Resume PDF lives at `public/resume.pdf`.
