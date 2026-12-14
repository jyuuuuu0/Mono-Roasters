"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SplitText from "./SplitText";
import Reveal from "./Reveal";
import { CountUp, Underlined } from "./Accents";
import { RotatingBadge, Sparkle } from "./Icons";
import { menu } from "@/lib/data";

const sig = menu[0];
const notes = ["에스프레소 더블샷", "직접 만든 바닐라빈 크림", "우유 · 오트 선택"];
const stats = [
  { n: 2, pad: 0, unit: "회", label: "매주 로스팅" },
  { n: 22, pad: 0, unit: "석", label: "넉넉한 좌석" },
  { n: 7, pad: 2, unit: ":00", label: "빵 굽는 시간" },
  { n: 1, pad: 0, unit: "가지", label: "하우스 블렌드" },
];

export default function Signature() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const bigX = useTransform(scrollYProgress, [0, 1], ["6%", "-18%"]);

  return (
    <section ref={ref} id="menu" className="relative overflow-hidden bg-ink py-28 text-paper md:py-40">
      {/* 배경에 흐르는 대형 워드 */}
      <motion.p
        style={{ x: bigX }}
        className="pointer-events-none absolute top-10 left-0 font-serif text-[34vw] leading-none font-light whitespace-nowrap text-paper/[0.05] italic select-none md:top-6 md:text-[300px]"
        aria-hidden
      >
        Signature Signature
      </motion.p>

      <div className="relative mx-auto max-w-[1280px] px-5 md:px-10">
        <Reveal>
          <p className="flex items-center gap-3 font-serif text-[18px] italic text-paper/60">
            <Sparkle size={12} /> The one you came for
          </p>
        </Reveal>

        <div className="mt-10 grid items-center gap-12 md:mt-14 md:grid-cols-12 md:gap-10">
          <div className="relative md:col-span-6">
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0 round 999px 999px 24px 24px)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0 round 999px 999px 24px 24px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
              className="relative aspect-[4/5] overflow-hidden bg-mute"
            >
              <motion.div style={{ y: imgY }} className="absolute -inset-[10%]">
                <Image src={sig.img} alt={sig.name} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" style={{ filter: "saturate(0.7)" }} />
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -right-2 -bottom-10 md:-right-12"
            >
              <RotatingBadge text="Best Seller · Since Day One · " size={124} className="bg-paper text-ink" />
            </motion.div>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <h2 className="font-serif text-[56px] leading-[0.95] font-light md:text-[104px]">
              <SplitText inView lines={["Mono", <span key="c" className="italic">Cream</span>, "Latte"]} />
            </h2>
            <Reveal delay={0.3}>
              <p className="mt-8 font-serif text-[22px] font-light md:text-[26px]">
                모노에 오면 <Underlined>꼭 마시는</Underlined> 한 잔.
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-[1.85] text-paper/60">{sig.desc} 크림은 매일 아침 소량만 만들어 오후에 품절되기도 해요.</p>
            </Reveal>

            <ul className="mt-8 border-t border-paper/15">
              {notes.map((n, i) => (
                <motion.li
                  key={n}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                  className="flex items-center justify-between border-b border-paper/15 py-3.5 text-[14px] text-paper/75"
                >
                  {n}
                  <span className="font-serif text-[14px] text-paper/40 italic">0{i + 1}</span>
                </motion.li>
              ))}
            </ul>

            <Reveal delay={0.5} className="mt-8 flex items-end justify-between">
              <p className="font-serif text-[48px] leading-none font-light md:text-[60px]">
                {sig.price.toLocaleString("ko-KR")}
                <span className="ml-1 text-[18px] text-paper/50">원</span>
              </p>
              <a href="#visit" className="group inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 text-[14px] text-ink transition-transform hover:-translate-y-0.5">
                마시러 가기 <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </Reveal>
          </div>
        </div>

        {/* 숫자 카운트업 */}
        <div className="mt-28 grid grid-cols-2 gap-px border-y border-paper/15 bg-paper/15 md:mt-36 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="bg-ink pl-4 first:pl-0 py-8 md:px-8 md:py-10">
              <p className="font-serif text-[56px] leading-none font-light md:text-[84px]">
                <CountUp to={s.n} pad={s.pad} />
                <span className="ml-1 text-[20px] text-paper/50 md:text-[24px]">{s.unit}</span>
              </p>
              <p className="mt-3 text-[13px] tracking-[0.04em] text-paper/55">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
