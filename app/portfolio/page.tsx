"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "@/lib/content";

const filters = ["All", "Ads", "Reels", "YouTube", "Animation"];

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");
  const projects = filter === "All" ? portfolio : portfolio.filter((project) => project.type === filter);
  return (
    <div className="min-h-screen bg-radial-stage px-4 pb-24 pt-36 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.34em] text-culture-cyan">Portfolio</p>
        <h1 className="max-w-4xl text-5xl font-black uppercase leading-none tracking-[-0.05em] md:text-8xl">Hover for the preview pulse.</h1>
        <div className="my-10 flex flex-wrap gap-3">
          {filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-full px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] transition ${filter === item ? 'bg-white text-black' : 'border border-white/10 bg-white/10 text-white/70 hover:text-white'}`}>{item}</button>)}
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} key={project.title} className="group relative min-h-96 overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 p-6">
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-40 transition duration-500 group-hover:scale-110 group-hover:opacity-80`} />
              <div className="absolute inset-x-8 top-10 h-28 rounded-full bg-white/30 blur-3xl transition group-hover:translate-y-16" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <span className="w-max rounded-full border border-white/20 bg-black/35 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-white/80">{project.type}</span>
                <div className="rounded-[1.4rem] bg-black/30 p-5 backdrop-blur-md">
                  <div className="mb-4 flex h-24 items-end gap-2 overflow-hidden rounded-xl bg-white/10 p-3">
                    {[32, 62, 44, 88, 54, 76, 36].map((height, barIndex) => <div key={barIndex} style={{ height: `${height}%` }} className="w-full rounded-t bg-white/70 transition group-hover:animate-pulse" />)}
                  </div>
                  <h2 className="text-3xl font-black">{project.title}</h2>
                  <p className="text-white/70">{project.metric}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
