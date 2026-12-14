"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import MapEmbed from "./MapEmbed";
import { ClockIcon, PinIcon } from "./Icons";
import { brand, hours } from "@/lib/data";
import { useOpenStatus } from "@/lib/useOpenStatus";

const kakaoLink = `https://map.kakao.com/link/map/${encodeURIComponent("모노 로스터스")},${brand.lat},${brand.lng}`;
const naverLink = `https://map.naver.com/p/search/${encodeURIComponent(brand.mapQuery)}`;

export default function Visit() {
  const status = useOpenStatus();

  return (
    <section id="visit" className="bg-stone/60 py-28 md:py-40">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <Reveal>
          <p className="font-serif text-[18px] italic">( Visit )</p>
        </Reveal>
        <h2 className="mt-4 font-serif text-[48px] leading-[1] font-light md:text-[96px]">
          <SplitText inView lines={[<span key="f">Find <span className="italic">us</span></span>]} />
        </h2>

        <div className="mt-14 grid gap-3 md:mt-20 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-7">
            <div className="relative h-[320px] overflow-hidden rounded-[20px] bg-line md:h-full md:min-h-[540px]">
              <MapEmbed query={brand.mapQuery} lat={brand.lat} lng={brand.lng} />
              {/* 지도 위에 떠 있는 핀 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute top-4 right-4 grid h-14 w-14 place-items-center rounded-full bg-paper shadow-lg"
              >
                <PinIcon size={28} />
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-5">
            <div className="flex h-full flex-col rounded-[20px] bg-paper p-6 md:p-10">
              <PinIcon size={40} />
              <a href={kakaoLink} target="_blank" rel="noreferrer" className="group mt-5 block">
                <p className="font-serif text-[24px] leading-[1.4] md:text-[28px]">
                  {brand.address} <span className="inline-block transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </p>
                <p className="mt-2 text-[14px] text-mute">{brand.addressHint} · 주차 불가</p>
              </a>

              <div className="mt-10 flex items-center justify-between">
                <ClockIcon size={34} />
                {status && (
                  <span className="inline-flex items-center gap-2 text-[13px]">
                    <span className="relative flex h-1.5 w-1.5">
                      {status.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/50" />}
                      <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${status.open ? "bg-ink" : "bg-ash"}`} />
                    </span>
                    {status.label}
                  </span>
                )}
              </div>
              <dl className="mt-4 border-t border-line">
                {hours.map((h, i) => (
                  <motion.div
                    key={h.day}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                    className="flex justify-between border-b border-line py-4 text-[15px]"
                  >
                    <dt className="text-mute">{h.day}</dt>
                    <dd className={`font-serif text-[18px] ${h.time.includes("휴무") ? "italic text-ash" : ""}`}>{h.time}</dd>
                  </motion.div>
                ))}
              </dl>
              <p className="mt-3 text-[12px] text-ash">라스트 오더는 마감 30분 전이에요.</p>

              <a
                href={`tel:${brand.phone}`}
                className="group relative mt-10 flex h-14 items-center justify-center overflow-hidden rounded-full bg-ink text-[15px] tracking-[0.04em] text-paper"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-mute transition-transform duration-500 group-hover:scale-y-100" />
                <span className="relative">전화하기 · {brand.phone}</span>
              </a>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a href={kakaoLink} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center rounded-full border border-line text-[13px] transition-colors hover:border-ink">
                  카카오맵
                </a>
                <a href={naverLink} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center rounded-full border border-line text-[13px] transition-colors hover:border-ink">
                  네이버 지도
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
