# 🎂 생일 선물 상자

<img src="docs/banner.png" alt="생일 선물 상자" width="900" />

> 생일인 사람에게 선물을 하나만 주기엔 아쉬워서, 작은 선물을 여러 개 준비했어요.<br/>
> 한 번에 다 보여 주는 대신 **상자를 하나씩 열어 보는 재미**를 주고 싶었어요.<br/>
> 그래서 링크 하나로 열어 보는 둘만의 **생일 선물 상자 캘린더**를 만들었어요.

🎁 **생일 선물 상자**는 받는 사람이 상자를 하나씩 눌러 열면 **메시지와 기프티콘**이 나오는 모바일 웹이에요.

- **상자 열기**: 리본 묶인 상자를 누르면 덜덜 흔들리다가 뚜껑이 열리고, 색종이가 빵 터져요.
- **선물 카드**: 상자마다 선물 이름 · 메시지 · 기프티콘(이미지 · 받기 링크)이 들어 있어요.
- **설정 파일 하나로 완성**: `src/gifts.config.ts` 에 메시지와 이미지 · 링크만 적으면 DB 없이 바로 배포돼요.

<br/>

## ✨ Features

### 1. 🎁 상자 열기

<img src="docs/flow-open.png" alt="상자 열기 흐름" width="1000" />

```mermaid
flowchart LR
  A[링크 열기<br/>/c/token] --> B{처음 왔어?}
  B -- 네 --> I[생일 인트로<br/>한 줄씩 등장]
  B -- 아니요 --> C
  I --> C[선물 상자 15개]
  C -->|상자 누르기| S[덜덜 흔들]
  S --> O[뚜껑 열림 · 색종이 💥]
  O --> G[선물 카드<br/>메시지 · 기프티콘]
  G -->|다음 상자 열기| C
  G -->|전부 열면| F[🎉 생일 축하해!]
```

- 처음 들어오면 "오늘은 → 바로... → 우리 OO의 생일이야! 🎂" 인트로가 풍선과 함께 나와요. 한 번 보면 다음부터는 바로 상자로 가고, 맨 아래 버튼으로 다시 볼 수 있어요.
- 안 연 상자는 가끔 살랑살랑 흔들리고, 연 상자는 뚜껑이 옆으로 넘어가 안에 든 선물 아이콘이 빼꼼 보여요.
- 위쪽 진행 막대에 몇 개를 열었는지 보이고, 모두 열면 축하 카드가 나와요. 연 상자를 다시 누르면 선물을 다시 볼 수 있어요.

<br/>

### 2. 🎟️ 기프티콘 넣기

<img src="docs/flow-gifticon.png" alt="기프티콘 카드" width="620" />

```mermaid
flowchart LR
  Cfg[gifts.config.ts<br/>emoji · title · message<br/>image · link] --> API[/api/tile/]
  API --> Card[선물 카드]
  Card --> Img[🖼️ 쿠폰 모양 이미지<br/>꾹 눌러 저장]
  Card --> Link[🎁 받으러 가기 버튼<br/>새 탭으로 열기]
```

`src/gifts.config.ts` 의 `gifts` 배열 순서가 상자 번호예요. 기프티콘은 **이미지와 링크 중 원하는 것만** 넣으면 돼요.

```ts
export const birthday = {
  token: "demo",          // 접속 주소 /c/demo → 받는 사람만 알게 추측하기 어려운 값으로
  recipientName: "OO",
  title: "HAPPY BIRTHDAY",
  gifts: [
    {
      emoji: "☕",
      title: "아이스 아메리카노",
      message: "생일 아침은 커피 한 잔으로 시작하자!",
      image: "/gifts/coffee.png",            // public/gifts 에 넣은 캡처 또는 https:// 이미지 주소
      link: "https://...",                   // 선물하기 · 쿠폰 받기 링크
      linkLabel: "기프티콘 받으러 가기",      // 버튼 문구 (생략 가능)
    },
    { emoji: "🎈", title: "풍선 하나", message: "첫 번째 상자 열었다!" }, // 메시지만
  ],
};
```

- 상자 개수는 배열 길이만큼 늘고 줄어요 (3열이라 3의 배수가 예뻐요).
- 링크는 `http(s)://` 주소만 버튼으로 만들어요. `javascript:` 같은 주소는 무시해요.
- 예시 기프티콘(`public/gifts/*.svg`)은 직접 그린 **SAMPLE** 쿠폰이에요. 실제 바코드가 아니에요.

<br/>

## 🛠️ Tech Stack & Architecture

![Next.js](https://img.shields.io/badge/Next.js_16-black?style=flat&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React_19-61DAFB?style=flat&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat&logo=tailwindcss&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat&logo=supabase&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-black?style=flat&logo=vercel&logoColor=white)

```mermaid
flowchart LR
  subgraph Phone[휴대폰 브라우저]
    UI[인트로 · 선물 상자<br/>선물 카드 · 색종이]
    LS[(localStorage<br/>인트로 · 연 상자)]
  end
  UI <--> API[Next.js Route Handlers<br/>/api/open · /api/tile]
  API --> Cfg[gifts.config.ts<br/>기본]
  API <-.-> DB[(Supabase<br/>선택)]
```

- 디자인은 이미지 없이 CSS로 그렸어요: 리본 상자 · 가랜드 · 풍선 · 땡땡이 배경 · 쿠폰 모양 카드. 글씨체는 Google Fonts **Poor Story** 예요.
- 기본은 **설정 파일 모드**라 DB가 필요 없어요. 연 상자 기록은 받는 사람의 브라우저(`localStorage`)에 남아요.
- 여러 사람에게 따로 보내거나 연 기록을 서버에 남기고 싶으면 **Supabase 모드**를 쓸 수 있어요 (아래 참고).

<details>
<summary><b>🗄️ Supabase 모드 (선택)</b></summary>

`gifts.config.ts` 의 token 이 아닌 주소로 들어오면 Supabase 에서 찾아요. 이때는 서버가 열림 기록을 확인해서, **안 연 상자의 선물은 돌려주지 않아요**.

```sql
create table calendars (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  recipient_name text
);

create table progress (
  id uuid primary key default gen_random_uuid(),
  calendar_id uuid references calendars(id),
  token text unique not null,      -- 받는 사람 링크 /c/{token}
  opened_tiles int[] default '{}',
  updated_at timestamptz default now()
);

create table tiles (
  calendar_id uuid references calendars(id),
  idx int check (idx between 1 and 15),
  message text,
  reward_image_path text,          -- Storage 'assets' 버킷 경로(서명 URL 발급) 또는 https 주소
  emoji text,                      -- 선택
  title text,                      -- 선택
  gift_url text,                   -- 선택: 기프티콘 받기 링크
  gift_label text,                 -- 선택: 버튼 문구
  primary key (calendar_id, idx)
);
```

```bash
# .env.local (Vercel 에도 같은 값 등록)
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=...      # 서버에서만 사용
```

</details>

<br/>

## 🚀 Run locally

```bash
npm install
npm run dev            # http://localhost:3000/c/demo
```

`src/gifts.config.ts` 의 `token` · 이름 · 선물만 바꾸고 Vercel 에 배포하면 끝이에요.

<br/>

## 📁 Structure

```
src/
├── gifts.config.ts          # 🎁 받는 사람 · 메시지 · 기프티콘 (여기만 고치면 돼요)
├── lib/
│   ├── calendar-data.ts     # 설정 파일 / Supabase 데이터 읽기
│   ├── local-store.ts       # localStorage 구독 (인트로 · 연 상자)
│   └── supabase-server.ts
└── app/
    ├── layout.tsx           # Poor Story 폰트
    ├── globals.css          # 노란 생일 테마 · 상자 · 애니메이션
    ├── api/{calendar,open,tile}/route.ts
    └── c/[token]/
        ├── page.tsx         # 데이터 읽고 화면 조립
        ├── IntroGate.tsx    # 생일 인트로
        ├── GiftCalendar.tsx # 선물 상자 그리드 · 열기
        ├── GiftModal.tsx    # 선물 카드 · 기프티콘
        ├── Confetti.tsx     # 색종이
        └── Balloons.tsx     # 풍선 장식
public/gifts/                # 기프티콘 이미지 (예시 SVG)
```

<br/>

> 이 저장소는 포트폴리오용 공개본이에요. 받는 사람 이름은 `OO` 으로, 메시지 · 기프티콘은 모두 **예시 데이터**로 바꿨어요.
