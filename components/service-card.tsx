"use client";

import { motion } from "framer-motion";

export function ServiceCard({ icon, title, summary, details, index }: { icon: string; title: string; summary: string; details: string; index: number }) {
  return (
    <motion.article initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08, duration: 0.55 }} whileHover={{ y: -10, rotateX: 4, rotateY: -4 }} className="group neon-border rounded-[2rem] bg-white/[0.055] p-6 backdrop-blur-xl">
      <div className="mb-8 flex items-center justify-between">
        <div className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/10 text-3xl shadow-neon transition group-hover:scale-110">{icon}</div>
        <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
      </div>
      <h3 className="mb-3 text-2xl font-black text-white">{title}</h3>
      <p className="mb-5 text-white/68">{summary}</p>
      <p className="text-sm leading-6 text-white/48">{details}</p>
    </motion.article>
  );
}
