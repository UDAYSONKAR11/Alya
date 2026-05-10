"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = cursor.current;
    if (!target) return;
    const xTo = gsap.quickTo(target, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(target, "y", { duration: 0.35, ease: "power3" });
    const move = (event: MouseEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return <div ref={cursor} className="cursor-glow" aria-hidden />;
}
