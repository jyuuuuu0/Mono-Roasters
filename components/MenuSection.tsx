"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SplitText from "./SplitText";
import Reveal from "./Reveal";
import { menu, type MenuItem } from "@/lib/data";

const won = (n: number) => n.toLocaleString("ko-KR");
const ease = [0.22, 1, 0.36, 1] as const;

function Card({ m, big = false, i }: { m: MenuItem; big?: boolean; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease }}
      className="group flex w-full flex-col"
    >
      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0 round 20px)" }}
        whileInView={{ clipPath: "inset(0% 0 0 0 round 20px)" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.2, delay: (i % 3) * 0.1, ease: [0.76, 0, 0.24, 1] }}
        className={`relative overflow-hidden rounded-[20px] bg-stone ${big ? "aspect-[4/5] md:aspect-auto md:flex-1" : "aspect-[4/5]"}`}
      >
        <Image
          src={m.img}
          alt={m.name}
          fill
          sizes={big ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"}
          className="tone object-cover group-hover:scale-[1.06]"
        />
        {m.tag && (
          <span className="absolute top-3 left-3 rounded-full bg-paper/90 px-3 py-1 font-serif text-[13px] italic backdrop-blur md:top-4 md:left-4">
            {m.tag === "BEST" ? "Signature" : "New"}
          </span>
        )}
        <span className="absolute right-3 bottom-3 grid h-10 w-10 translate-y-3 place-items-center rounded-full bg-paper text-[16px] opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:right-4 md:bottom-4">
          ↗
        </span>
      </motion.div>
      <div className={big ? "pt-5" : "pt-4"}>
        <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
          <h3 className={`font-serif font-normal ${big ? "text-[24px] md:text-[30px]" : "text-[18px] md:text-[20px]"}`}>{m.name}</h3>
          <p className="shrink-0 font-serif text-[17px] md:text-[19px]">{won(m.price)}</p>
        </div>
        <p className="mt-2 font-serif text-[15px] text-ash italic">{m.en}</p>
        <p className={`mt-2 text-[14px] leading-[1.75] text-mute ${big ? "md:text-[15px]" : "hidden md:block"}`}>{m.desc}</p>
      </div>
    </motion.article>
  );
}

export default function MenuSection() {
  const rest = menu.slice(1); // 시그니처는 위 Signature 섹션에서 단독 소개
  return (
    <section id="menu-more" className="bg-stone/60 py-28 md:py-40">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="font-serif text-[18px] italic">( Menu )</p>
            </Reveal>
            <h2 className="mt-4 font-serif text-[48px] leading-[1] font-light md:text-[96px]">
              <SplitText inView lines={[<span key="c">And <span className="italic">more</span></span>]} />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-xs text-[14px] leading-[1.85] text-mute">
              모든 커피는 디카페인·오트밀크로 바꿀 수 있어요 (+500원).
              <br />
              가격 단위: 원
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-3 gap-y-10 md:mt-20 md:grid-cols-4 md:gap-x-6 md:gap-y-14">
          {rest.map((m, i) => (
            <Card key={m.name} m={m} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
