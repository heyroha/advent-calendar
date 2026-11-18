// DB 없이 화면을 확인하기 위한 데모 데이터. /c/demo 로 접속한다.
export const DEMO_TOKEN = "demo";

export const demoCalendar = {
  id: "demo-calendar",
  title: "HAPPY BIRTHDAY CALENDAR",
  recipient_name: "OO",
  theme_key: "pastel",
};

const gifts = ["🎂", "🎈", "🧁", "🎀", "🌷", "🍰", "🧸", "💌", "🍓", "🌈", "🎵", "☕", "📷", "⭐", "🎁"];

export const demoTiles = gifts.map((emoji, i) => ({
  message:
    i === 14
      ? "마지막 상자까지 열어줘서 고마워!\n오늘 하루가 제일 행복한 날이 되길 바랄게 🎉"
      : `${i + 1}번째 선물이야 ${emoji}\n여기에 하고 싶은 말을 적어 두면 돼.`,
  image: `/demo/gift.svg`,
}));

// 데모 서버가 떠 있는 동안만 유지되는 열림 상태.
// Next.js 는 페이지와 API 라우트를 따로 번들링하므로 globalThis 에 두어 같은 Set 을 공유한다.
const g = globalThis as typeof globalThis & { __demoOpened?: Set<number> };
export const demoOpened = (g.__demoOpened ??= new Set<number>([1, 2, 5]));
