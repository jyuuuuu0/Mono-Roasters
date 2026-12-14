// 모든 사진: Pexels (https://www.pexels.com/license/) — 상업적 사용 무료, 출처 표기 불필요
// 원본 확인: https://www.pexels.com/photo/<ID>/
export const px = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const brand = {
  name: "모노 로스터스",
  en: "MONO ROASTERS",
  phone: "02-000-0000", // 가상 번호
  address: "서울 성동구 연무장길 00, 1층", // 가상 주소
  addressHint: "성수역 3번 출구에서 도보 6분",
  mapQuery: "서울 성동구 연무장길",
  lat: 37.5432,
  lng: 127.056,
  instagram: "https://instagram.com/",
  instagramId: "@mono.roasters",
};

export const hero = {
  img: px(14866314, 2400), // 밝은 원목 인테리어
};

export const about = {
  imgA: px(7401892, 1200), // 창가 자리
  imgB: px(4349954, 1200), // 에스프레소 머신
};

export const principles = [
  { title: "한 가지 블렌드", body: "하우스 블렌드는 단 하나. 대신 매주 계절에 맞게 배합을 조금씩 다듬어요." },
  { title: "주 2회 로스팅", body: "월·목요일 성수 로스터리에서 그 주에 쓸 만큼만 볶아 가장 맛있을 때 내립니다." },
  { title: "22석의 여백", body: "테이블 간격을 넓게 두었어요. 혼자 와도, 오래 머물러도 편안하도록." },
];

export type MenuItem = {
  name: string;
  en: string;
  desc: string;
  price: number;
  img: string;
  cat: "Coffee" | "Signature" | "Bakery";
  tag?: string;
};

export const menu: MenuItem[] = [
  {
    name: "모노 크림 라떼",
    en: "Mono Cream Latte",
    desc: "직접 만든 바닐라빈 크림을 올린 아이스 라떼. 모노에 오면 꼭 마시는 한 잔.",
    price: 6500,
    img: px(18142624, 1400),
    cat: "Signature",
    tag: "BEST",
  },
  { name: "플랫 화이트", en: "Flat White", desc: "하우스 블렌드의 단맛이 선명한 진한 우유 커피.", price: 5300, img: px(34452164, 900), cat: "Coffee" },
  { name: "솔티 카라멜 라떼", en: "Salted Caramel Latte", desc: "수제 카라멜과 말돈 소금 한 꼬집.", price: 6300, img: px(8605909, 900), cat: "Signature", tag: "NEW" },
  { name: "버터 크루아상", en: "Butter Croissant", desc: "매일 아침 7시, 매장에서 구워요.", price: 4300, img: px(20002837, 900), cat: "Bakery" },
  { name: "당근 케이크", en: "Carrot Cake", desc: "크림치즈 프로스팅, 덜 달게.", price: 7000, img: px(36509504, 900), cat: "Bakery" },
];

export const gallery = [
  { img: px(5699662, 1400), alt: "화이트 톤의 바 카운터" },
  { img: px(35373520, 1000), alt: "테라조 테이블 위 에스프레소" },
  { img: px(20661977, 1000), alt: "초록이 보이는 창가 좌석" },
  { img: px(36895623, 1000), alt: "라떼 아트" },
  { img: px(9816760, 1400), alt: "원두와 굿즈가 놓인 선반" },
  { img: px(20468734, 1000), alt: "테이크아웃 아이스 라떼" },
];

/** 0=일 ... 6=토, null = 휴무 */
export const schedule: Record<number, [number, number] | null> = {
  0: [10, 21],
  1: null,
  2: [8, 21],
  3: [8, 21],
  4: [8, 21],
  5: [8, 21],
  6: [10, 21],
};

export const hours = [
  { day: "화 – 금", time: "08:00 – 21:00" },
  { day: "토 · 일", time: "10:00 – 21:00" },
  { day: "월요일", time: "정기 휴무" },
];
