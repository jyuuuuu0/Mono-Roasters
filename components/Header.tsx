"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { brand } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#space", label: "Space" },
  { href: "#visit", label: "Visit" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-paper/80 backdrop-blur-xl" : ""}`}>
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:h-[72px] md:px-10">
        <a href="#top" onClick={() => setOpen(false)} className="font-serif text-[24px] leading-none font-normal tracking-[0.14em]">
          MONO
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="group relative font-serif text-[18px] italic">
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-ink transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
          <a
            href={`tel:${brand.phone}`}
            className="rounded-full border border-ink px-5 py-2 text-[13px] tracking-[0.08em] transition-colors duration-300 hover:bg-ink hover:text-paper"
          >
            CALL
          </a>
        </nav>

        <button
          className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[7px] md:hidden"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-px w-6 bg-ink transition duration-300 ${open ? "translate-y-[4px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-ink transition duration-300 ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* 스크롤 진행 바 */}
      <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-ink/70" />

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="flex h-[calc(100dvh-65px)] flex-col bg-paper px-5 pt-10 pb-10 md:hidden"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + 0.06 * i, duration: 0.6 }}
                className="flex items-baseline gap-4 border-b border-line py-4 font-serif text-[46px] leading-none font-light italic"
              >
                <span className="font-sans text-[11px] not-italic text-ash">0{i + 1}</span>
                {l.label}
              </motion.a>
            ))}
            <div className="mt-auto space-y-1 text-[14px] text-mute">
              <p>{brand.address}</p>
              <a href={`tel:${brand.phone}`} className="block text-ink">
                {brand.phone}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
