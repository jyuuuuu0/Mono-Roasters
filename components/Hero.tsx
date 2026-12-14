"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { brand, hero } from "@/lib/data";
import { useOpenStatus } from "@/lib/useOpenStatus";
import SplitText from "./SplitText";
import { RotatingBadge, Sparkle } from "./Icons";
import { Circled } from "./Accents";

const ease = [0.22, 1, 0.36, 1] as const;
const D = 1.5; // 인트로 이후 시작

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const status = useOpenStatus();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section ref={ref} id="top" className="relative mx-auto max-w-[1280px] px-5 pt-28 md:px-10 md:pt-36">
      <motion.div style={{ y: titleY }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: D, duration: 0.8 }}
          className="flex items-center justify-between text-[11px] tracking-[0.3em] text-mute uppercase"
        >
          <span>Specialty Coffee &amp; Bakery</span>
          <span className="hidden md:inline">Seongsu — Seoul</span>
          <span>Est. 2024</span>
        </motion.div>

        <h1 className="mt-8 font-serif md:mt-10">
          <SplitText
            delay={D + 0.1}
            className="block text-center text-[64px] leading-[0.95] font-light tracking-[-0.01em] md:text-[150px] md:leading-[0.9]"
            lines={[
              "Mono",
              <span key="r" className="italic">
                Roasters
              </span>,
            ]}
          />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: D + 0.5, duration: 1, ease }}
          className="mx-auto mt-8 flex max-w-xl flex-col items-center text-center md:mt-10"
        >
          <Sparkle size={12} className="text-ash" />
          <p className="mt-5 font-serif text-[20px] leading-[1.7] font-light md:text-[24px]">덜어낼수록, 맛은 <Circled delay={D + 1.2}>선명해집니다</Circled>.</p>
          <p className="mt-2 text-[14px] leading-[1.8] text-mute md:text-[15px]">성수동 골목, 한 가지 블렌드와 매일 굽는 빵이 있는 작은 커피 바</p>
        </motion.div>
      </motion.div>

      <div className="relative mt-12 md:mt-16">
        <motion.div
          initial={{ clipPath: "inset(18% 12% 18% 12% round 24px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 24px)" }}
          transition={{ delay: D + 0.3, duration: 1.6, ease: [0.76, 0, 0.24, 1] }}
          className="group relative aspect-[4/5] overflow-hidden rounded-[24px] bg-stone sm:aspect-[16/10] md:aspect-[16/8]"
        >
          <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
            <Image src={hero.img} alt="햇살이 드는 원목 인테리어의 모노 로스터스 매장" fill priority sizes="(min-width:1280px) 1200px, 100vw" className="tone object-cover" />
          </motion.div>

          {status && (
            <motion.span
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: D + 1.4 }}
              className="absolute top-4 left-4 inline-flex h-9 items-center gap-2.5 rounded-full bg-paper/85 px-4 text-[12px] tracking-[0.02em] backdrop-blur md:top-6 md:left-6"
            >
              <span className="relative flex h-1.5 w-1.5">
                {status.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/50" />}
                <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${status.open ? "bg-ink" : "bg-ash"}`} />
              </span>
              {status.label}
            </motion.span>
          )}

          <motion.a
            href="#visit"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: D + 1.5 }}
            className="absolute bottom-4 left-4 rounded-2xl bg-paper/85 px-4 py-3 backdrop-blur transition-colors hover:bg-paper md:bottom-6 md:left-6 md:px-5 md:py-4"
          >
            <p className="text-[11px] tracking-[0.2em] text-mute uppercase">Find us</p>
            <p className="mt-1 text-[14px]">{brand.addressHint} →</p>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: D + 1.1, duration: 1.2, ease }}
          className="absolute right-3 -bottom-12 md:-top-16 md:right-10 md:bottom-auto"
        >
          <RotatingBadge text="Mono Roasters · Seongsu · Est 2024 · " className="bg-paper text-ink shadow-[0_10px_40px_-12px_rgba(0,0,0,0.25)]" size={108} />
        </motion.div>
      </div>
    </section>
  );
}
