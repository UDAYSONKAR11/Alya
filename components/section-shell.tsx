"use client";

import { motion } from "framer-motion";

export function SectionShell({ eyebrow, title, children, className = "" }: { eyebrow: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 ${className}`}>
      <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="mb-12 max-w-3xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.34em] text-culture-cyan">{eyebrow}</p>
        <h2 className="text-balance text-4xl font-black tracking-tight text-white md:text-6xl">{title}</h2>
      </motion.div>
      {children}
    </section>
  );
}
