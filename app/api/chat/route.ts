import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { message } = (await request.json()) as { message?: string };
  const text = message?.toLowerCase() ?? "";

  let reply = "For a precise quote, send your platform, number of videos, deadline, and budget. Starter is best for testing, Growth for weekly momentum, and Pro for full content systems.";

  if (text.includes("price") || text.includes("cost") || text.includes("package")) {
    reply = "Packages begin at ₹4,999/month for Starter, ₹9,999/month for Growth, and ₹19,999/month for Pro. Custom launch/ad sprints can be scoped after the brief.";
  }

  if (text.includes("reel") || text.includes("short")) {
    reply = "For reels, we recommend a hook-first workflow: 3 opening variants, rapid captions, sound design, and retention pacing. Growth is usually the sweet spot.";
  }

  if (text.includes("ai")) {
    reply = "AI-generated videos include prompt direction, synthetic b-roll, stylized scenes, and a human edit pass so the final output feels intentional, not generic.";
  }

  return NextResponse.json({ reply });
}
