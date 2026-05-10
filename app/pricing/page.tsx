import Link from "next/link";
import { SectionShell } from "@/components/section-shell";
import { pricing } from "@/lib/content";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-radial-stage pt-28">
      <SectionShell eyebrow="Pricing" title="Monthly editing momentum without the agency bloat.">
        <div className="grid gap-6 lg:grid-cols-3">
          {pricing.map((tier) => (
            <article key={tier.name} className={`neon-border flex min-h-[520px] flex-col rounded-[2rem] p-7 transition duration-500 hover:-translate-y-3 ${tier.featured ? 'bg-white text-black' : 'bg-white/[0.06] text-white backdrop-blur-xl'}`}>
              {tier.featured && <span className="mb-4 w-max rounded-full bg-black px-3 py-1 text-xs font-black uppercase tracking-[0.22em] text-culture-cyan">Most requested</span>}
              <h2 className="text-3xl font-black">{tier.name}</h2>
              <p className={`mt-3 ${tier.featured ? 'text-black/60' : 'text-white/60'}`}>{tier.bestFor}</p>
              <div className="my-8"><span className="text-5xl font-black tracking-[-0.06em]">{tier.price}</span><span className={tier.featured ? 'text-black/50' : 'text-white/50'}>{tier.cadence}</span></div>
              <ul className="space-y-4">
                {tier.features.map((feature) => <li key={feature} className="flex gap-3"><span className="text-culture-cyan">✦</span><span>{feature}</span></li>)}
              </ul>
              <Link href={`/contact?package=${tier.name}`} className={`mt-auto rounded-full px-5 py-4 text-center font-black uppercase tracking-[0.16em] ${tier.featured ? 'bg-black text-white hover:bg-culture-magenta' : 'bg-white text-black hover:bg-culture-cyan'}`}>Choose {tier.name}</Link>
            </article>
          ))}
        </div>
      </SectionShell>
    </div>
  );
}
