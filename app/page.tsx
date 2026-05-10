import Link from "next/link";
import { Chatbot } from "@/components/chatbot";
import { HeroStage } from "@/components/hero-stage";
import { SectionShell } from "@/components/section-shell";
import { ServiceCard } from "@/components/service-card";
import { portfolio, services } from "@/lib/content";


export default function Home() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-radial-stage">
        <HeroStage />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,3,10,0.12),rgba(5,3,10,0.84))]" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-4 pb-24 pt-36 sm:px-6 lg:px-8">
          <p className="mb-5 max-w-max rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.32em] text-culture-cyan backdrop-blur-xl">Premium post-production studio</p>
          <h1 className="text-balance max-w-5xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.06em] text-white md:text-8xl lg:text-9xl">We Don’t Edit Videos. We Break Culture.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70 md:text-xl">Cinematic edits, AI visuals, motion systems, and social strategy for brands and creators who refuse to blend into the feed.</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className="rounded-full bg-white px-7 py-4 text-center font-black uppercase tracking-[0.18em] text-culture-black transition hover:bg-culture-cyan">Get Your Video Edited</Link>
            <Link href="/portfolio" className="rounded-full border border-white/15 bg-white/10 px-7 py-4 text-center font-black uppercase tracking-[0.18em] text-white backdrop-blur-xl transition hover:border-culture-magenta">View the Cuts</Link>
          </div>
        </div>
      </section>

      <SectionShell eyebrow="Signal stack" title="Everything needed to turn raw footage into scroll-stopping cultural moments.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 5).map((service, index) => <ServiceCard key={service.slug} {...service} index={index} />)}
        </div>
      </SectionShell>

      <SectionShell eyebrow="Proof of motion" title="A portfolio grid built for campaigns, creators, launch films, and animated stories.">
        <div className="grid gap-5 md:grid-cols-3">
          {portfolio.slice(0, 3).map((project) => (
            <article key={project.title} className="group relative min-h-72 overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-6">
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-70 transition duration-500 group-hover:scale-110 group-hover:opacity-90`} />
              <div className="absolute inset-5 rounded-[1.5rem] border border-white/20 bg-black/20 backdrop-blur-sm" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <span className="w-max rounded-full bg-black/35 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-white/80">{project.type}</span>
                <div>
                  <h3 className="text-3xl font-black text-white">{project.title}</h3>
                  <p className="mt-2 text-white/80">{project.metric}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
      <Chatbot />
    </>
  );
}
