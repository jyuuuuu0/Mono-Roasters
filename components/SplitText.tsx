"use client";

import { motion, type Variants } from "framer-motion";

/** 줄 단위로 마스크 안에서 위로 떠오르는 텍스트
 *  (관찰 대상은 바깥 래퍼 — 마스크 안 요소는 잘려 있어서 화면 진입 감지가 안 되기 때문) */
export default function SplitText({
  lines,
  className,
  delay = 0,
  inView = false,
}: {
  lines: React.ReactNode[];
  className?: string;
  delay?: number;
  inView?: boolean;
}) {
  const line: Variants = {
    hidden: { y: "110%" },
    show: (i: number) => ({ y: "0%", transition: { duration: 1.1, delay: delay + i * 0.12, ease: [0.22, 1, 0.36, 1] } }),
  };
  const trigger = inView ? { whileInView: "show", viewport: { once: true, margin: "-60px" } } : { animate: "show" };

  return (
    <motion.span className={className} initial="hidden" {...trigger}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className="block" variants={line} custom={i}>
            {l}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
