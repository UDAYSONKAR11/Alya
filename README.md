# Alya

A full-stack AI concierge for Dubai luxury real estate, featuring a chat agent and Stripe payment checkout.

## Features
- AI chat powered by OpenAI.
- Stripe Checkout deposit collection.
- Luxury single-page UI ready to deploy.

## Quick start
```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:3000.

## Environment variables
- `OPENAI_API_KEY`: OpenAI API key for chat completions.
- `OPENAI_MODEL`: Optional model override (default `gpt-4o-mini`).
- `STRIPE_SECRET_KEY`: Stripe secret key for Checkout.
- `PORT`: Server port (default 3000).

## Deployment
This app is deployable to platforms like Render, Fly.io, Railway, or a VPS.

1. Install dependencies.
2. Set environment variables from `.env.example`.
3. Run `npm start`.

## Payment flow
The checkout endpoint creates a one-time payment session for a consultation deposit.
Adjust amount and description in `server/index.js` as needed.
