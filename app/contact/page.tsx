"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setStatus(response.ok ? "success" : "error");
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <div className="min-h-screen bg-radial-stage px-4 pb-24 pt-36 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.34em] text-culture-cyan">Contact</p>
          <h1 className="text-5xl font-black uppercase leading-none tracking-[-0.05em] md:text-8xl">Let’s break your next video.</h1>
          <p className="mt-6 text-lg leading-8 text-white/65">Send the mission: platform, deadline, budget, and what your audience should feel after the first three seconds.</p>
        </div>
        <form onSubmit={submit} className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-2xl md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2 text-sm font-bold uppercase tracking-[0.18em] text-white/60">Name<input name="name" required className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-base font-normal normal-case tracking-normal text-white outline-none focus:border-culture-cyan" /></label>
            <label className="space-y-2 text-sm font-bold uppercase tracking-[0.18em] text-white/60">Email<input name="email" type="email" required className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-base font-normal normal-case tracking-normal text-white outline-none focus:border-culture-cyan" /></label>
            <label className="space-y-2 text-sm font-bold uppercase tracking-[0.18em] text-white/60">Project type<select name="projectType" required className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-base font-normal normal-case tracking-normal text-white outline-none focus:border-culture-cyan"><option>Video Editing</option><option>Motion Graphics</option><option>AI-Generated Videos</option><option>Animated Explainer</option><option>Social Strategy</option></select></label>
            <label className="space-y-2 text-sm font-bold uppercase tracking-[0.18em] text-white/60">Budget<select name="budget" required className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-base font-normal normal-case tracking-normal text-white outline-none focus:border-culture-cyan"><option>₹4,999 - ₹9,999</option><option>₹10,000 - ₹19,999</option><option>₹20,000+</option></select></label>
          </div>
          <label className="mt-5 block space-y-2 text-sm font-bold uppercase tracking-[0.18em] text-white/60">Brief<textarea name="message" rows={6} className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-base font-normal normal-case tracking-normal text-white outline-none focus:border-culture-cyan" placeholder="Paste links, goals, deadline, and style references." /></label>
          <button disabled={status === "loading"} className="mt-6 w-full rounded-full bg-white px-6 py-4 font-black uppercase tracking-[0.18em] text-black transition hover:bg-culture-cyan disabled:cursor-wait disabled:opacity-60">{status === "loading" ? "Sending Signal..." : "Send Project Signal"}</button>
          {status === "success" && <p className="mt-4 rounded-2xl bg-culture-cyan/15 px-4 py-3 text-culture-cyan">Signal received. We’ll respond with the next cut plan.</p>}
          {status === "error" && <p className="mt-4 rounded-2xl bg-red-500/15 px-4 py-3 text-red-200">Something glitched. Please try again.</p>}
        </form>
      </div>
    </div>
  );
}
