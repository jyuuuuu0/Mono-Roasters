"use client";

import { motion } from "framer-motion";
import { brand } from "@/lib/data";
import { SteamCup } from "./Icons";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pt-20 pb-28 text-paper/55 md:pt-28 md:pb-12">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="text-paper">
            <SteamCup size={48} />
            <p className="mt-6 font-serif text-[24px] font-light md:text-[30px]">덜어낼수록, 맛은 선명해집니다.</p>
          </div>
          <div className="flex gap-12 text-[13px]">
            <div className="space-y-2">
              <p className="font-serif text-[15px] text-paper/35 italic">Contact</p>
              <a href={`tel:${brand.phone}`} className="block text-paper hover:underline">
                {brand.phone}
              </a>
              <a href={brand.instagram} target="_blank" rel="noreferrer" className="block text-paper hover:underline">
                Instagram
              </a>
            </div>
            <div className="space-y-2">
              <p className="font-serif text-[15px] text-paper/35 italic">Address</p>
              <p className="text-paper">{brand.address}</p>
            </div>
          </div>
        </div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-16 flex overflow-hidden font-serif text-[29vw] leading-[0.8] font-light tracking-[0.04em] text-paper md:mt-24 md:text-[260px]">
          {"MONO".split("").map((c, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { y: "100%" }, show: { y: 0, transition: { duration: 1.1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } } }}
              className="inline-block pb-[0.06em]"
            >
              {c}
            </motion.span>
          ))}
        </motion.div>

        <div className="mt-10 flex flex-col gap-2 border-t border-paper/10 pt-6 text-[11px] leading-relaxed tracking-[0.02em] md:flex-row md:justify-between">
          <p>모노 로스터스 · 대표 홍길동 · 사업자등록번호 000-00-00000</p>
          <p>포트폴리오용 가상 브랜드입니다 · Photos from Pexels</p>
        </div>
      </div>
    </footer>
  );
}
