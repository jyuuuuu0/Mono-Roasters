"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SteamCup } from "./Icons";

/** 첫 방문 시 1.6초 인트로 — 세션당 한 번 */
export default function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("mono-intro") === "1";
      sessionStorage.setItem("mono-intro", "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) return setShow(false);
    const t = setTimeout(() => setShow(false), 1700);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink text-paper"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <SteamCup size={52} />
            </motion.div>
            <div className="flex overflow-hidden font-serif text-[56px] leading-none font-light tracking-[0.18em] md:text-[80px]">
              {"MONO".split("").map((c, i) => (
                <motion.span key={i} initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>
                  {c}
                </motion.span>
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 0.6, letterSpacing: "0.4em" }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="text-[11px] uppercase"
            >
              Roasters · Seongsu
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
