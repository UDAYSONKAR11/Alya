"use client";

import { useState } from "react";

type Message = { role: "bot" | "user"; text: string };

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([{ role: "bot", text: "Tell me your platform, deadline, and content goal — I’ll suggest a package." }]);
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    setMessages((current) => [...current, { role: "user", text }]);
    setLoading(true);
    const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: text }) });
    const data = (await response.json()) as { reply: string };
    setMessages((current) => [...current, { role: "bot", text: data.reply }]);
    setLoading(false);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[min(92vw,360px)] rounded-[1.5rem] border border-white/10 bg-black/70 p-4 shadow-magenta backdrop-blur-2xl">
          <div className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-culture-cyan">Culture Bot</div>
          <div className="mb-3 h-64 space-y-3 overflow-y-auto pr-2">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`rounded-2xl px-4 py-3 text-sm ${message.role === "bot" ? "bg-white/10 text-white/80" : "ml-8 bg-culture-violet text-white"}`}>{message.text}</div>
            ))}
            {loading && <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white/60">Thinking in jump cuts…</div>}
          </div>
          <div className="flex gap-2">
            <input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === "Enter" && void send()} className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm outline-none focus:border-culture-cyan" placeholder="Ask about edits..." />
            <button onClick={() => void send()} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black">Send</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen((value) => !value)} className="rounded-full bg-gradient-to-r from-culture-cyan to-culture-magenta px-5 py-3 text-sm font-black uppercase tracking-[0.18em] text-white shadow-neon">AI Chat</button>
    </div>
  );
}
