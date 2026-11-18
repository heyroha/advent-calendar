// 루트 주소로 들어오면 받은 링크로 다시 들어오도록 안내한다 (선물 token 은 노출하지 않음)
export default function Home() {
  return (
    <main className="party-bg min-h-dvh flex items-center justify-center px-6">
      <div className="gift-card text-center max-w-sm">
        <div className="text-6xl mb-3 bob">🎁</div>
        <h1 className="text-3xl mb-2">Birthday Gift Box</h1>
        <p className="text-lg text-[var(--ink-soft)]">선물 링크로 들어와 주세요!</p>
      </div>
    </main>
  );
}
