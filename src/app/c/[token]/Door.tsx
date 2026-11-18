import Illust, { isIllustName, type IllustName } from "@/components/Illust";

export type DoorStyle = "arch" | "panel" | "double" | "round" | "window";

const STYLES: DoorStyle[] = ["arch", "panel", "double", "window", "round", "panel", "arch", "window", "double", "round"];
const COLORS = ["#ffe38a", "#bfe3c0", "#ffc9d4", "#bcdcf5", "#ffd3a8", "#dccdf5"];
const DECOS: (IllustName | null)[] = [null, "hearts", null, "sakura", null, "clover", "sparkles", null];

export function doorLook(idx: number) {
  const i = idx - 1;
  return {
    style: STYLES[i % STYLES.length],
    color: COLORS[(i * 5) % COLORS.length],
    deco: DECOS[i % DECOS.length],
  };
}

/** 문 앞면 장식 (모양마다 다르게) */
function Front({ idx, style, deco }: { idx: number; style: DoorStyle; deco: IllustName | null }) {
  const num = <span className="plaque">{idx}</span>;
  switch (style) {
    case "arch":
      return (
        <>
          <span className="arch-win" />
          {num}
          <span className="panel-box" style={{ top: "52%", bottom: "12%" }} />
          <span className="knob" />
        </>
      );
    case "panel":
      return (
        <>
          {num}
          <span className="panel-box" style={{ top: "34%", bottom: "42%" }} />
          <span className="panel-box" style={{ top: "64%", bottom: "10%" }} />
          <span className="knob" />
          {deco && (
            <span className="door-deco" style={{ bottom: "auto", top: "36%" }}>
              <Illust name={deco} size="100%" />
            </span>
          )}
        </>
      );
    case "window":
      return (
        <>
          <span className="panes">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="plaque" style={{ top: "auto", bottom: "8%" }}>
            {idx}
          </span>
          {deco && (
            <span className="door-deco" style={{ bottom: "auto", top: "1%", width: "30%" }}>
              <Illust name={deco} size="100%" />
            </span>
          )}
        </>
      );
    case "round":
      return (
        <>
          <span className="porthole" />
          {num}
        </>
      );
    case "double":
      return null; // 양문은 각 문짝에서 따로 그린다
  }
}

/** 문 하나 (상태 클래스 opened · shaking · just 는 감싸는 .door-cell 버튼에 붙인다) */
export default function Door({
  idx,
  opened,
  icon,
  title,
}: {
  idx: number;
  opened: boolean;
  icon: string | null;
  title: string | null;
}) {
  const { style, color, deco } = doorLook(idx);
  const inside: IllustName = isIllustName(icon) ? icon : "gift";
  const back = <span className="face back">{title ?? "열었어!"}</span>;

  return (
    <>
      <span className={`frame ${style}`} style={{ "--door": color } as React.CSSProperties}>
        <span className="hole shape">
          {opened && <Illust name={inside} size="78%" className="illust" />}
        </span>
        {style === "double" ? (
          <>
            <span className="leaf">
              <span className="face">
                <span className="panel-box" style={{ top: "12%", bottom: "12%", left: "20%", right: "20%" }} />
                <span className="plaque" style={{ top: "30%", left: "auto", right: "-2px", transform: "none", minWidth: 24 }}>
                  {idx}
                </span>
                <span className="knob" />
              </span>
              <span className="face back" />
            </span>
            <span className="leaf r">
              <span className="face">
                <span className="panel-box" style={{ top: "12%", bottom: "12%", left: "20%", right: "20%" }} />
                <span className="knob" />
              </span>
              {back}
            </span>
          </>
        ) : (
          <span className="leaf">
            <span className="face">
              <Front idx={idx} style={style} deco={deco} />
            </span>
            {back}
          </span>
        )}
      </span>
      <span className="door-step" />
    </>
  );
}
