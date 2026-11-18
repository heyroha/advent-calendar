import { notFound } from "next/navigation";
import IntroGate from "./IntroGate";
import GiftCalendar from "./GiftCalendar";
import { getCalendar, getProgress, tileCount } from "@/lib/calendar-data";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;

  const prog = await getProgress(token);
  if (!prog) notFound();
  const calendar = await getCalendar(token, prog.calendar_id);
  if (!calendar) notFound();

  return (
    <IntroGate token={token} recipientName={calendar.recipient_name}>
      <GiftCalendar
        token={token}
        title={calendar.title || "HAPPY BIRTHDAY"}
        recipientName={calendar.recipient_name}
        count={tileCount(token)}
        serverOpened={prog.opened_tiles}
      />
    </IntroGate>
  );
}
