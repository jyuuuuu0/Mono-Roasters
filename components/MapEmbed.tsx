"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    kakao: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  }
}

const KAKAO_KEY = process.env.NEXT_PUBLIC_KAKAO_MAP_KEY;

/**
 * NEXT_PUBLIC_KAKAO_MAP_KEY 가 있으면 카카오맵, 없으면 키 없이 동작하는 구글 지도 임베드를 보여줍니다.
 */
export default function MapEmbed({ query: _query, lat, lng }: { query: string; lat: number; lng: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [kakaoReady, setKakaoReady] = useState(false);

  useEffect(() => {
    if (!KAKAO_KEY || !box.current) return;
    const draw = () => {
      window.kakao.maps.load(() => {
        const { maps } = window.kakao;
        const center = new maps.LatLng(lat, lng);
        const map = new maps.Map(box.current, { center, level: 3 });
        new maps.Marker({ position: center, map });
        map.setZoomable(false);
        setKakaoReady(true);
      });
    };
    if (window.kakao?.maps) return draw();
    const s = document.createElement("script");
    s.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_KEY}&autoload=false`;
    s.onload = draw;
    document.head.appendChild(s);
  }, [lat, lng]);

  if (KAKAO_KEY) {
    return <div ref={box} className="h-full w-full" aria-label="카카오 지도" data-ready={kakaoReady} />;
  }

  return (
    <iframe
      title="매장 위치 지도"
      src={`https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`}
      className="h-full w-full border-0 grayscale-[60%] contrast-[0.95]"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
