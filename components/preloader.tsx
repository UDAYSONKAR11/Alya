"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55 }} className="fixed inset-0 z-[100] grid place-items-center bg-culture-black">
          <motion.div initial={{ scale: 0.72, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.14, opacity: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="text-center">
            <div className="mx-auto mb-5 grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-culture-cyan via-culture-violet to-culture-magenta text-2xl font-black shadow-magenta">BC</div>
            <p className="text-xs font-bold uppercase tracking-[0.55em] text-white/60">Loading Culture Break</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
