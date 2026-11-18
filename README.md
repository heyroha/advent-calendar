<div align="center">

# 🎂 Birthday Advent Calendar

**생일 선물 상자 캘린더** — 링크 하나로 받는 사람이 15개의 상자를 원하는 순서로 열며 메시지와 선물 이미지를 확인하는 모바일 웹

<img src="https://img.shields.io/badge/Next.js%2016-E5DBFF?style=flat-square&logo=nextdotjs&logoColor=5F3DC4"/> <img src="https://img.shields.io/badge/React%2019-E5DBFF?style=flat-square&logo=react&logoColor=5F3DC4"/> <img src="https://img.shields.io/badge/TypeScript-E5DBFF?style=flat-square&logo=typescript&logoColor=5F3DC4"/> <img src="https://img.shields.io/badge/Tailwind%20CSS%204-E5DBFF?style=flat-square&logo=tailwindcss&logoColor=5F3DC4"/> <img src="https://img.shields.io/badge/Supabase-E5DBFF?style=flat-square&logo=supabase&logoColor=5F3DC4"/> <img src="https://img.shields.io/badge/Vercel-E5DBFF?style=flat-square&logo=vercel&logoColor=5F3DC4"/>

</div>

---

## 📱 화면

> 아래 스크린샷은 DB 없이 실행하는 **데모 모드**(`/c/demo`)로 찍었다. 받는 사람 이름은 `OO`으로 익명 처리했다.

### 1. 인트로 — 생일 축하 메시지가 한 줄씩 나타났다 사라진다

<table>
<tr>
<td align="center" width="33%"><img src="docs/screenshots/01_intro_1.png" width="240"/></td>
<td align="center" width="33%"><img src="docs/screenshots/02_intro_3.png" width="240"/></td>
<td align="center" width="33%"><img src="docs/screenshots/03_intro_4.png" width="240"/></td>
</tr>
<tr>
<td align="center"><sub>"오늘은" → "바로.."</sub></td>
<td align="center"><sub>"우리 OO의 생일이야!" (이름은 DB 값)</sub></td>
<td align="center"><sub>마지막 문장 후 캘린더로 이동</sub></td>
</tr>
</table>

처음 한 번만 재생되고(`localStorage`), 캘린더 하단의 **처음 페이지 다시보기** 버튼으로 다시 볼 수 있다.

### 2. 캘린더 → 상자 열기 → 선물 확인

<table>
<tr>
<td align="center" width="25%"><img src="docs/screenshots/04_calendar.png" width="220"/></td>
<td align="center" width="25%"><img src="docs/screenshots/05_opening.png" width="220"/></td>
<td align="center" width="25%"><img src="docs/screenshots/06_reward.png" width="220"/></td>
<td align="center" width="25%"><img src="docs/screenshots/08_calendar_after.png" width="220"/></td>
</tr>
<tr>
<td align="center"><sub><b>캘린더</b><br/>15개 파스텔 상자, 연 상자는 OPENED 뱃지 · 안 연 상자는 🔒</sub></td>
<td align="center"><sub><b>여는 중</b><br/>열림 상태를 서버에 저장</sub></td>
<td align="center"><sub><b>선물</b><br/>메시지 + 선물 이미지(Storage 서명 URL)</sub></td>
<td align="center"><sub><b>다시 캘린더</b><br/>15번 상자가 OPENED 로 바뀜</sub></td>
</tr>
</table>

### 3. 아직 열지 않은 상자에 바로 접근하면

<img src="docs/screenshots/07_locked.png" width="220"/>

선물 페이지 URL(`/reward/9`)을 직접 입력해도, 서버가 열림 기록을 확인한 뒤 내용을 돌려주지 않는다.

---

## 🧭 동작 흐름

```
받는 사람 링크  /c/{token}
   │
   ├─ 인트로(IntroGate)  ── 처음 접속 시만 재생
   │
   ├─ 캘린더  ── progress.opened_tiles 로 열림 상태 표시
   │     │  상자 클릭
   │     ▼
   ├─ /c/{token}/tile/{n}   ── POST /api/open  → opened_tiles 에 n 추가
   │     ▼
   └─ /c/{token}/reward/{n} ── GET /api/tile   → 열린 상자만 메시지·이미지 반환
```

| API | 하는 일 |
|---|---|
| `GET /api/calendar?token=` | 캘린더 정보와 15개 상자의 열림 여부 |
| `POST /api/open` `{ token, idx }` | 상자 열림 기록 (1~15 정수만 허용) |
| `GET /api/tile?token=&idx=` | 열린 상자의 메시지와 선물 이미지 서명 URL(1시간) |

- 받는 사람마다 **추측하기 어려운 token** 으로 접근하고, DB 접근은 모두 서버(Route Handler·Server Component)에서 service role 키로 한다. 클라이언트에는 키가 노출되지 않는다.
- 선물 이미지는 비공개 Storage 버킷에 두고 열린 상자에 대해서만 서명 URL을 발급한다.

---

## 🗄️ Supabase 스키마

코드가 조회하는 컬럼을 기준으로 정리한 테이블 구조다.

```sql
create table calendars (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  recipient_name text,          -- 인트로·헤더에 표시되는 받는 사람 이름
  theme_key text default 'pastel'
);

create table progress (
  id uuid primary key default gen_random_uuid(),
  calendar_id uuid references calendars(id),
  token text unique not null,   -- 받는 사람 링크 /c/{token}
  opened_tiles int[] default '{}',
  updated_at timestamptz default now()
);

create table tiles (
  calendar_id uuid references calendars(id),
  idx int check (idx between 1 and 15),
  message text,
  reward_image_path text,       -- Storage 'assets' 버킷 안의 경로
  primary key (calendar_id, idx)
);
```

Storage 에 비공개 버킷 `assets` 를 만들고 선물 이미지를 올린 뒤 `tiles.reward_image_path` 에 경로를 넣는다.

---

## 🚀 실행

```bash
npm install
npm run dev
```

- **데모 모드**: Supabase 환경변수 없이 실행하고 <http://localhost:3000/c/demo> 로 접속한다. 데모 데이터는 `src/lib/demo-data.ts`.
- **실제 운영**: `.env.local` 에 아래 값을 넣는다. Vercel 에 배포할 때도 같은 환경변수를 등록한다.

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=...   # 서버에서만 사용
```

---

## 📁 구조

```
src/
├── lib/
│   ├── supabase-server.ts   # 서버 전용 Supabase 클라이언트
│   ├── calendar-data.ts     # DB 조회·갱신 (데모 모드 분기 포함)
│   └── demo-data.ts         # 데모 데이터
└── app/
    ├── layout.tsx           # Gaegu 손글씨 폰트
    ├── api/{calendar,open,tile}/route.ts
    └── c/[token]/
        ├── page.tsx              # 캘린더
        ├── CalendarShell.tsx     # 인트로 다시보기 버튼
        ├── IntroGate.tsx         # 인트로 애니메이션
        ├── tile/[idx]/           # 상자 열기
        └── reward/[idx]/         # 선물 보기
```

## 🔧 정리한 점

- 헤더·인트로·선물 화면에 직접 적혀 있던 받는 사람 이름과 애칭, 생일 날짜를 지우고, 이름은 `calendars.recipient_name` 값을 쓰도록 바꿨다 (예전에는 DB 값을 무시하고 고정 문구를 출력).
- 세 API 와 캘린더 페이지에 중복돼 있던 DB 조회 코드를 `calendar-data.ts` 로 모았다.
- `/api/open` 이 `1.5` 같은 정수가 아닌 번호도 받던 문제를 막았다.
- `/api/tile` 오류 응답에 버킷 경로·DB 오류 상세가 그대로 담기던 것을 서버 로그로만 남기도록 바꿨다.
- DB 없이 화면을 확인할 수 있는 데모 모드를 추가했다.
