import { SectionShell } from "@/components/section-shell";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/content";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-radial-stage pt-28">
      <SectionShell eyebrow="Offerings" title="Five production engines for creators, companies, and agencies moving at internet speed.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => <ServiceCard key={service.slug} {...service} index={index} />)}
        </div>
      </SectionShell>
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl md:grid-cols-3">
          {['Brief decoded', 'Edit engineered', 'Culture deployed'].map((item, index) => <div key={item} className="rounded-[1.5rem] bg-black/25 p-6"><span className="text-culture-cyan">0{index + 1}</span><h3 className="mt-3 text-2xl font-black">{item}</h3><p className="mt-3 text-white/60">A focused production sprint with rhythm, story, and platform context baked into every frame.</p></div>)}
        </div>
      </section>
    </div>
  );
}
