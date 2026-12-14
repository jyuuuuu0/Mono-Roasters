"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { brand } from "@/lib/data";

/** 모바일 전용 하단 고정 바 — 히어로를 지나면 나타남 */
export default function MobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pt-2 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5 rounded-full bg-ink/95 p-1.5 shadow-xl shadow-black/20 backdrop-blur">
            <a href={`tel:${brand.phone}`} className="flex h-12 items-center justify-center rounded-full text-[14px] tracking-[0.04em] text-paper">
              전화하기
            </a>
            <a href="#visit" className="flex h-12 items-center justify-center rounded-full bg-paper text-[14px] tracking-[0.04em] text-ink">
              오시는 길
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
