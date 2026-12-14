"use client";

import { motion, type Variants } from "framer-motion";

/** 화면에 들어오면 선이 그려지는 라인 아이콘 */
const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.4, delay: i * 0.18, ease: [0.65, 0, 0.35, 1] },
      opacity: { duration: 0.2, delay: i * 0.18 },
    },
  }),
};

type IconProps = { size?: number; className?: string; delay?: number };

function Svg({ size = 44, className, children }: { size?: number; className?: string; children: React.ReactNode }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      className={className}
      aria-hidden
    >
      {children}
    </motion.svg>
  );
}

const P = ({ d, i = 0 }: { d: string; i?: number }) => <motion.path d={d} variants={draw} custom={i} />;

export function BeanIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <P d="M24 6c9 0 15 8 15 18s-6 18-15 18S9 34 9 24 15 6 24 6Z" />
      <P i={1} d="M24 6c-4 6-4 10 0 18s4 12 0 18" />
    </Svg>
  );
}

export function FlameIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <P d="M24 42c-8 0-13-5-13-12 0-8 7-11 8-20 4 3 6 6 6 9 2-2 3-4 3-7 5 4 9 10 9 18 0 7-5 12-13 12Z" />
      <P i={1} d="M24 42c-3 0-5-2-5-5 0-4 5-6 5-10 3 3 5 6 5 10 0 3-2 5-5 5Z" />
    </Svg>
  );
}

export function ChairIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <P d="M15 8v22h20" />
      <P i={1} d="M15 30v12M35 30v12M17 24h18" />
      <P i={2} d="M15 8c3-1 5-1 7 0" />
    </Svg>
  );
}

export function PinIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <P d="M24 43s13-12 13-23a13 13 0 0 0-26 0c0 11 13 23 13 23Z" />
      <P i={1} d="M24 25a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
    </Svg>
  );
}

export function ClockIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <P d="M24 42a18 18 0 1 0 0-36 18 18 0 0 0 0 36Z" />
      <P i={1} d="M24 13v11l7 5" />
    </Svg>
  );
}

/** 김이 계속 피어오르는 커피잔 */
export function SteamCup({ size = 56, className }: { size?: number; className?: string }) {
  const steam = ["M19 15c-3-3 3-5 0-9", "M24 15c-3-3 3-5 0-9", "M29 15c-3-3 3-5 0-9"];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" className={className} aria-hidden>
      {steam.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          initial={{ pathLength: 0, opacity: 0, y: 3 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0], y: [3, 0, -3] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.45, ease: "easeInOut" }}
        />
      ))}
      <path d="M11 20h26v8a11 11 0 0 1-11 11h-4a11 11 0 0 1-11-11v-8Z" />
      <path d="M37 23h2a4 4 0 0 1 0 8h-3" />
      <path d="M9 42h30" />
    </svg>
  );
}

/** 천천히 회전하는 원형 텍스트 배지 */
export function RotatingBadge({ text, size = 132, className }: { text: string; size?: number; className?: string }) {
  return (
    <div className={`relative grid place-items-center rounded-full ${className ?? ""}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
        </defs>
        <text className="fill-current font-serif text-[9px] uppercase">
          <textPath href="#circle" textLength={236} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <SteamCup size={size * 0.36} />
    </div>
  );
}

/** 별 모양 구분 장식 */
export function Sparkle({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}
