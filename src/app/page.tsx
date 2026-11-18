import Illust from "@/components/Illust";

// 루트 주소로 들어오면 받은 링크로 다시 들어오도록 안내한다 (선물 token 은 노출하지 않음)
export default function Home() {
  return (
    <main className="min-h-dvh flex items-center justify-center px-6">
      <div className="sketch shadow text-center max-w-sm px-8 py-7">
        <Illust name="cat-wave" size={110} className="mx-auto floaty" />
        <h1 className="text-3xl mt-2 mb-1">Birthday Gift Doors</h1>
        <p className="text-lg text-[var(--ink-soft)]">선물 링크로 들어와 주세요!</p>
      </div>
    </main>
  );
}
