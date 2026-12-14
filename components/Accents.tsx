"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** 손으로 그린 듯한 타원 — 글자를 감싸며 그려짐 */
export function Circled({ children, delay = 0.4 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <motion.svg
        viewBox="0 0 200 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-[16%] -inset-y-[38%] h-[176%] w-[132%]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        aria-hidden
      >
        <motion.path
          d="M168 14C130 2 52 4 22 22 0 36 8 62 60 72c50 9 118 2 132-22 10-18-12-34-56-40"
          variants={{
            hidden: { pathLength: 0 },
            show: { pathLength: 1, transition: { duration: 1.2, delay, ease: [0.65, 0, 0.35, 1] } },
          }}
        />
      </motion.svg>
    </span>
  );
}

/** 밑줄이 왼쪽에서 그어짐 */
export function Underlined({ children, delay = 0.3 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block">
      {children}
      <motion.svg viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-[0.12em] left-0 h-[0.28em] w-full" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" initial="hidden" whileInView="show" viewport={{ once: true }} aria-hidden>
        <motion.path d="M2 8C50 3 120 2 198 6" variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] } } }} />
      </motion.svg>
    </span>
  );
}

/** 검은 알약 배경이 펼쳐지며 반전되는 강조어 */
export function Inverted({ children, delay = 0.5 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.span initial="hidden" whileInView="show" viewport={{ once: true }} className="relative inline-block px-[0.28em]">
      <motion.span
        className="absolute inset-x-0 inset-y-[0.06em] rounded-full bg-ink"
        style={{ originX: 0 }}
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, delay, ease: [0.76, 0, 0.24, 1] } } }}
      />
      <motion.span
        className="relative"
        variants={{ hidden: { color: "var(--color-ink)" }, show: { color: "var(--color-paper)", transition: { duration: 0.3, delay: delay + 0.45 } } }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/** 화면에 들어오면 0부터 세어 올라가는 숫자 */
export function CountUp({ to, pad = 0, duration = 1.6 }: { to: number; pad?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className="lining-nums tabular-nums">
      {String(v).padStart(pad, "0")}
    </span>
  );
}
