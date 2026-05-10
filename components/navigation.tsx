"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" }
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <motion.header initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} className="fixed left-0 right-0 top-0 z-50 px-4 py-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-2xl md:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-culture-cyan via-culture-violet to-culture-magenta text-sm font-black text-white shadow-neon">BC</span>
          <span className="hidden text-sm font-bold uppercase tracking-[0.28em] text-white sm:block">The Breaking Culture</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="relative rounded-full px-4 py-2 text-sm text-white/70 transition hover:text-white">
              {pathname === link.href && <motion.span layoutId="active-nav" className="absolute inset-0 rounded-full bg-white/10" />}
              <span className="relative">{link.label}</span>
            </Link>
          ))}
        </div>
        <Link href="/contact" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-culture-black transition hover:bg-culture-cyan md:px-5">
          Start a Project
        </Link>
      </nav>
    </motion.header>
  );
}
