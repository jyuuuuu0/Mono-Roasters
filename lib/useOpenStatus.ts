"use client";

import { useEffect, useState } from "react";
import { schedule } from "./data";

type Status = { open: boolean; label: string } | null;

/** 서울 시간 기준 현재 영업 여부 */
export function useOpenStatus(): Status {
  const [status, setStatus] = useState<Status>(null);

  useEffect(() => {
    const calc = () => {
      const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Seoul" }));
      const today = schedule[now.getDay()];
      const h = now.getHours() + now.getMinutes() / 60;
      if (today && h >= today[0] && h < today[1]) {
        setStatus({ open: true, label: `영업 중 · ${today[1]}:00 마감` });
      } else {
        let d = (now.getDay() + (today && h < today[0] ? 0 : 1)) % 7;
        while (!schedule[d]) d = (d + 1) % 7;
        const same = d === now.getDay();
        setStatus({ open: false, label: `영업 준비 중 · ${same ? "오늘" : "다음 영업일"} ${schedule[d]![0]}:00 오픈` });
      }
    };
    calc();
    const t = setInterval(calc, 60_000);
    return () => clearInterval(t);
  }, []);

  return status;
}
