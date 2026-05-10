# The Breaking Culture

A production-ready, cinematic Next.js website for **The Breaking Culture** — a premium video editing agency with a full-screen React Three Fiber hero, motion-rich service pages, portfolio filtering, pricing, lead capture, and an AI-style client query chatbot.

## Tech Stack

- **Frontend:** Next.js App Router, React, TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion, GSAP
- **3D:** Three.js, React Three Fiber, Drei
- **Backend:** Next.js API routes
- **Database:** MongoDB lead capture
- **Email:** Nodemailer SMTP notifications
- **Deployment:** Vercel-ready

## Folder Structure

```txt
app/
  api/chat/route.ts       # AI-style client query assistant
  api/leads/route.ts      # MongoDB lead capture + optional email notification
  about/                  # Agency story and team avatar cards
  contact/                # Lead form
  portfolio/              # Filterable project grid
  pricing/                # Monthly pricing cards
  services/               # Offerings page
components/               # Navigation, 3D scene, motion sections, UI systems
lib/                      # Content constants and MongoDB client
public/                   # Static assets
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local`:

```bash
cp .env.example .env.local
```

3. Add your MongoDB and SMTP values in `.env.local`.

4. Start the development server:

```bash
npm run dev
```

5. Open <http://localhost:3000>.

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string for lead capture. |
| `MONGODB_DB` | No | Database name. Defaults to `breaking-culture`. |
| `SMTP_HOST` | No | SMTP host for lead notification emails. |
| `SMTP_PORT` | No | SMTP port. Defaults to `587`. |
| `SMTP_SECURE` | No | Set to `true` for secure SMTP. |
| `SMTP_USER` | No | SMTP username. |
| `SMTP_PASS` | No | SMTP password. |
| `SMTP_FROM` | No | Sender email. Defaults to `SMTP_USER`. |
| `LEAD_NOTIFY_TO` | No | Recipient for lead notification emails. |

## Vercel Deployment

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Add the environment variables listed above in **Project Settings → Environment Variables**.
4. Deploy. Vercel will run `npm install` and `npm run build` automatically.

## Production Notes

- The 3D hero is lazy-loaded with SSR disabled to keep initial server rendering reliable.
- React Three Fiber uses bounded DPR and performance settings for smoother mobile behavior.
- MongoDB connections are cached for serverless reuse.
- SMTP notifications are optional; lead capture still works when email variables are omitted.
