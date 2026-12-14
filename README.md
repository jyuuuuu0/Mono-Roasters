<img width="1280" height="420" alt="banner" src="https://github.com/user-attachments/assets/282b04d0-b1d8-4a4e-93a5-4b10ad229677" /><p align="center">

<h3 align="center">덜어낼수록, 맛은 선명해집니다.</h3>

<p align="center">
  성수동의 가상 스페셜티 카페 <b>모노 로스터스</b>의 원페이지 랜딩 사이트<br/>
  "1페이지로도 가게가 충분히 예뻐 보인다"를 보여주기 위한 외주 포트폴리오 작업물입니다.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-111111?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-111111?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-111111?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Framer_Motion-111111?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/TypeScript-111111?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vercel-111111?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<p align="center">
  <a href="#"><b>Live Demo</b></a> &nbsp;·&nbsp; <a href="#-섹션-구성">섹션 구성</a> &nbsp;·&nbsp; <a href="#-시작하기">시작하기</a>
</p>

> [!NOTE]
> 모노 로스터스는 **실제로 존재하지 않는 가상 브랜드**입니다. 주소·전화번호·사업자 정보는 모두 예시이며, 사진은 [Pexels](https://www.pexels.com/license/)의 무료 이미지를 사용했습니다.

<!--
## 📸 Screenshots
배포 후 캡처를 docs/screenshots/ 에 넣고 아래 주석을 해제하세요.

| PC | Mobile |
| :---: | :---: |
| <img src="docs/screenshots/hero-pc.png" width="560" /> | <img src="docs/screenshots/mobile-full.png" width="220" /> |
| <img src="docs/screenshots/signature-pc.png" width="560" /> | <img src="docs/screenshots/menu-mobile.png" width="220" /> |
-->

<br/>

## ✦ 디자인 컨셉

| | |
| --- | --- |
| **키워드** | 미니멀 · 무채색 · 에디토리얼 · 감성 카페 |
| **컬러** | `#F4F4F2` Paper &nbsp; `#E8E8E5` Stone &nbsp; `#9A9A96` Ash &nbsp; `#121212` Ink |
| **타이포** | Cormorant Garamond (영문) · Noto Serif KR (한글 제목) · Noto Sans KR (본문) |
| **사진 톤** | 채도를 낮춰 무채색 무드에 맞추고, 호버 시 원래 색으로 복원 |
| **리듬** | 밝은 섹션과 블랙 섹션을 번갈아 배치해 스크롤에 강약을 줌 |

<br/>

## ✦ 섹션 구성

| # | 섹션 | 포인트 |
| :-: | --- | --- |
| 0 | **Intro** | 첫 방문 시 블랙 커튼 위로 `MONO` 글자가 떠오른 뒤 걷힘 (세션당 1회) |
| 1 | **Hero** | 줄 단위 텍스트 리빌, 가운데서 펼쳐지는 사진, 회전하는 원형 배지, 손글씨 타원 강조, **실시간 영업 상태** |
| 2 | **Marquee** | 기울어진 블랙 띠 위로 흐르는 이탤릭 키워드 |
| 3 | **About** | 반전 알약 강조, 반대 방향 패럴랙스 사진 2장, 선이 그려지는 라인 아이콘 3종 |
| 4 | **Signature** | 블랙 반전 섹션, 아치형 사진 리빌, 흐르는 대형 워드, 숫자 카운트업 |
| 5 | **Menu** | 아래에서 열리는 카드 리빌, 호버 확대 + ↗ 버튼 |
| 6 | **Space** | PC 벤토 그리드 / 모바일 가로 스와이프 갤러리 |
| 7 | **Visit** | 지도 임베드, 떠다니는 핀, 영업시간, 카카오맵·네이버 지도 바로가기 |
| 8 | **Footer** | 한 글자씩 올라오는 대형 워드마크 |

<br/>

## ✦ 기능

- **모바일 우선 반응형** — 390px 기준으로 설계하고 PC로 확장
- **원탭 액션** — 전화번호를 누르면 바로 전화, 주소를 누르면 지도 앱 열기
- **모바일 하단 고정 CTA** — 히어로를 지나면 `전화하기 / 오시는 길` 바가 나타남
- **실시간 영업 상태** — 서울 시간 기준으로 영업 중 / 준비 중과 다음 오픈 시간 표시
- **지도** — 카카오맵 키가 있으면 카카오맵, 없으면 구글 지도로 자동 대체
- **스크롤 진행 바**와 부드러운 앵커 스크롤
- **접근성** — `prefers-reduced-motion` 설정 시 애니메이션 최소화, 시맨틱 마크업, 키보드 포커스

<br/>

## ✦ 시작하기

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
```

### 카카오맵 사용 (선택)

```bash
cp .env.example .env.local
# NEXT_PUBLIC_KAKAO_MAP_KEY 에 카카오 JavaScript 키 입력
```

[카카오 개발자 콘솔](https://developers.kakao.com) → 내 애플리케이션 → 플랫폼 › Web 에 `http://localhost:3000` 과 배포 도메인을 등록하세요. Vercel에 배포할 때는 환경변수에도 같은 키를 추가합니다.

### 배포

GitHub 레포를 [Vercel](https://vercel.com/new)에서 Import → Deploy. 별도 설정은 필요 없습니다.

<br/>

## ✦ 프로젝트 구조

```
app/
├─ layout.tsx          # 폰트, 메타데이터(OG)
├─ page.tsx            # 섹션 조합
└─ globals.css         # 컬러 토큰, 공통 스타일
components/
├─ Intro · Header · Hero · Marquee · About
├─ Signature · MenuSection · Space · Visit · Footer
├─ MobileCTA · MapEmbed
├─ Icons.tsx           # 라인 아이콘, 김 나는 커피잔, 회전 배지
├─ Accents.tsx         # 손글씨 타원·밑줄, 반전 강조, 카운트업
└─ SplitText · Reveal  # 텍스트·스크롤 리빌
lib/
├─ data.ts             # 상호·주소·메뉴·사진·영업시간 (콘텐츠 전부 여기)
└─ useOpenStatus.ts    # 실시간 영업 상태 훅
```

<br/>

## ✦ 다른 가게로 바꾸려면

1. **`lib/data.ts`** — 상호, 주소, 전화, 메뉴와 가격, 사진, 영업시간을 수정
2. **`app/globals.css`** — `@theme` 의 컬러 토큰을 브랜드 색으로 교체
3. **`app/layout.tsx`** — 사이트 제목, 설명, OG 이미지 수정

코드 수정 없이 데이터 파일만 바꿔도 다른 매장 사이트로 쓸 수 있도록 구성했습니다.

<br/>

## ✦ Credits

- Photos — [Pexels](https://www.pexels.com/license/) (상업적 사용 무료, 출처 표기 불필요). 사용한 사진 ID는 `lib/data.ts` 에 있으며 `https://www.pexels.com/photo/<ID>/` 에서 원본을 확인할 수 있습니다.
- Fonts — [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), [Noto Serif KR](https://fonts.google.com/noto/specimen/Noto+Serif+KR), [Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR) (SIL Open Font License)
- Icons — 직접 제작한 SVG 라인 아이콘

<br/>

<p align="center">
  Designed &amp; developed by <a href="https://github.com/jyuuuuu0"><b>Jiyu Kim</b></a>
</p>
