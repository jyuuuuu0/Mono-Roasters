"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { brand, gallery } from "@/lib/data";

// 데스크톱 벤토 그리드 배치
const spans = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-8",
  "md:hidden",
];

export default function Space() {
  return (
    <section id="space" className="py-28 md:py-40">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-5 md:flex-row md:items-end md:px-10">
        <div>
          <Reveal>
            <p className="font-serif text-[18px] italic">( Space )</p>
          </Reveal>
          <h2 className="mt-4 font-serif text-[34px] leading-[1.35] font-light md:text-[54px]">
            <SplitText inView lines={["빛이 오래 머무는", "22석의 공간"]} />
          </h2>
        </div>
        <Reveal delay={0.2}>
          <a href={brand.instagram} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 font-serif text-[20px] italic">
            <span className="relative">
              {brand.instagramId}
              <span className="absolute -bottom-0.5 left-0 h-px w-full bg-ink transition-transform duration-500 group-hover:scale-x-0" />
            </span>
            <span className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
          </a>
        </Reveal>
      </div>

      {/* 모바일: 가로 스와이프 / 데스크톱: 벤토 그리드 */}
      <div className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 md:mx-auto md:mt-20 md:grid md:max-w-[1280px] md:auto-rows-[290px] md:grid-cols-12 md:gap-6 md:overflow-visible md:px-10">
        {gallery.map((g, i) => (
          <motion.figure
            key={g.img}
            initial={{ clipPath: "inset(0 0 100% 0 round 20px)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0 round 20px)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1.3, delay: (i % 3) * 0.12, ease: [0.76, 0, 0.24, 1] }}
            className={`group relative aspect-[3/4] w-[72vw] shrink-0 snap-start overflow-hidden rounded-[20px] bg-stone md:aspect-auto md:w-auto ${spans[i]}`}
          >
            <motion.div
              initial={{ scale: 1.25 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1.8, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image src={g.img} alt={g.alt} fill sizes="(min-width:768px) 50vw, 72vw" className="tone object-cover group-hover:scale-[1.04]" />
            </motion.div>
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/90 px-3 py-1.5 text-[12px] backdrop-blur transition duration-500 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
              {g.alt}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
