"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { Inverted } from "./Accents";
import { BeanIcon, ChairIcon, FlameIcon } from "./Icons";
import { about, principles } from "@/lib/data";

const icons = [BeanIcon, FlameIcon, ChairIcon];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const yB = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section id="about" className="mx-auto max-w-[1280px] px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-8 md:grid-cols-12">
        <Reveal className="md:col-span-3">
          <p className="font-serif text-[18px] italic">( About )</p>
        </Reveal>
        <div className="md:col-span-9">
          <h2 className="font-serif text-[30px] leading-[1.5] font-light md:text-[46px] md:leading-[1.45]">
            <SplitText
              inView
              lines={[<span key="m">MONO는 <Inverted delay={0.9}>하나</Inverted>라는 뜻이에요.</span>, "메뉴를 늘리는 대신", <span key="a" className="text-ash">한 잔을 더 정확하게 만듭니다.</span>]}
            />
          </h2>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-lg text-[15px] leading-[1.9] text-mute md:text-[16px]">
              좋은 원두, 알맞은 온도, 넉넉한 자리. 커피에 필요한 건 그 정도면 충분하다고 생각해요. 그래서 모노에는 화려한 메뉴판 대신 매주 조금씩 다듬는
              블렌드 하나와, 오래 앉아 있어도 괜찮은 테이블이 있습니다.
            </p>
          </Reveal>
        </div>
      </div>

      <div ref={ref} className="mt-20 grid grid-cols-12 gap-3 md:mt-28 md:gap-6">
        <Reveal className="col-span-12 md:col-span-7">
          <div className="group relative aspect-[4/3] overflow-hidden rounded-[24px] bg-stone">
            <motion.div style={{ y: yA }} className="absolute -inset-[8%]">
              <Image src={about.imgA} alt="창가 자리에 앉아 커피를 마시는 손님" fill sizes="(min-width:768px) 60vw, 100vw" className="tone object-cover" />
            </motion.div>
          </div>
        </Reveal>
        <Reveal className="col-span-8 col-start-5 md:col-span-4 md:col-start-9 md:mt-32" delay={0.15}>
          <div className="group relative aspect-[3/4] overflow-hidden rounded-[24px] bg-stone">
            <motion.div style={{ y: yB }} className="absolute -inset-[10%]">
              <Image src={about.imgB} alt="에스프레소 머신에서 커피를 내리는 바리스타" fill sizes="(min-width:768px) 35vw, 70vw" className="tone object-cover" />
            </motion.div>
          </div>
        </Reveal>
      </div>

      <div className="mt-20 grid border-t border-line md:mt-28 md:grid-cols-3">
        {principles.map((p, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={p.title} delay={i * 0.1} className={`border-b border-line py-10 md:border-b-0 md:px-8 md:py-12 ${i ? "md:border-l" : "md:pl-0"}`}>
              <Icon size={48} />
              <p className="mt-8 font-serif text-[13px] tracking-[0.2em] text-ash">0{i + 1}</p>
              <h3 className="mt-2 font-serif text-[24px] font-normal md:text-[26px]">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-mute">{p.body}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
