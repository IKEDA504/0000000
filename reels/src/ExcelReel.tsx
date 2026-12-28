import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { FONT } from "./fonts";

const NAVY = "#0d2350";
const YELLOW = "#ffd83d";
const GREEN = "#107c41";
const INK = "#14213d";

const ROWS: [string, number][] = [
  ["2026/11/5", 12800],
  ["2026/11/18", 9400],
  ["2026/12/1", 15200],
  ["2026/12/8", 8600],
  ["2026/12/15", 21000],
  ["2026/12/22", 13500],
  ["2027/1/6", 7900],
];
const FORMULA = '=SUMIFS(B:B,A:A,">="&D2,\nA:A,"<"&EDATE(D2,1))';

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
const yen = (n: number) => n.toLocaleString("en-US");
const totalOf = (month: string) =>
  ROWS.filter(([d]) => d.startsWith(month + "/")).reduce((s, r) => s + r[1], 0);

/** 0 → 1 with a small overshoot, starting at `at`. */
const usePop = (at: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [at, at + 10], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.34, 1.5, 0.64, 1),
  });
};

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: -760,
          top: -340,
          width: 2600,
          height: 2600,
          rotate: `${frame * 0.05}deg`,
          background:
            "repeating-conic-gradient(#17397c 0deg 9deg, transparent 9deg 18deg)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(13,35,80,0) 25%, rgba(8,20,50,0.85) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const Title: React.FC<{ top: string; main: string; still?: boolean }> = ({
  top,
  main,
  still,
}) => {
  const pop = usePop(0);
  return (
    <div
      style={{
        position: "absolute",
        top: 262,
        left: 60,
        right: 60,
        textAlign: "center",
        fontWeight: 900,
        scale: still ? 1 : 0.85 + pop * 0.15,
        opacity: still ? 1 : Math.min(1, pop * 2),
      }}
    >
      <div
        style={{
          color: "white",
          fontSize: 84,
          lineHeight: 1.25,
          WebkitTextStroke: "16px #081432",
          paintOrder: "stroke fill",
        }}
      >
        {top}
      </div>
      <div
        style={{
          display: "inline-block",
          marginTop: 14,
          padding: "6px 34px 14px",
          background: YELLOW,
          color: INK,
          fontSize: 98,
          lineHeight: 1.25,
          whiteSpace: "nowrap",
          rotate: "-1.5deg",
        }}
      >
        {main}
      </div>
    </div>
  );
};

const Caption: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "absolute",
      top: 1432,
      left: 90,
      right: 90,
      textAlign: "center",
      color: "white",
      fontSize: 56,
      fontWeight: 900,
      lineHeight: 1.4,
      WebkitTextStroke: "14px #081432",
      paintOrder: "stroke fill",
      whiteSpace: "pre-line",
    }}
  >
    {children}
  </div>
);

const COLS = [56, 236, 184, 34, 224, 186];
const x = (i: number) => COLS.slice(0, i).reduce((a, b) => a + b, 0);
const HEAD = 54;
const ROW = 82;

const Cell: React.FC<{
  col: number;
  row: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ col, row, children, style }) => (
  <div
    style={{
      position: "absolute",
      left: x(col),
      top: row === 0 ? 0 : HEAD + (row - 1) * ROW,
      width: COLS[col],
      height: row === 0 ? HEAD : ROW,
      boxSizing: "border-box",
      borderRight: "2px solid #d5dbe3",
      borderBottom: "2px solid #d5dbe3",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      paddingRight: 12,
      fontSize: 38,
      fontWeight: 700,
      color: INK,
      whiteSpace: "nowrap",
      fontVariantNumeric: "tabular-nums",
      ...style,
    }}
  >
    {children}
  </div>
);

const Sheet: React.FC<{
  month: string;
  /** Frame at which the total appears. Negative = already there. */
  resultAt: number;
  /** Frame at which matching rows start lighting up. */
  highlightAt: number;
  activeCell?: "D2" | "E2";
  still?: boolean;
}> = ({ month, resultAt, highlightAt, activeCell, still }) => {
  const frame = useCurrentFrame();
  const pop = usePop(resultAt);
  const shown = frame >= resultAt;
  const total = totalOf(month);
  const label = `${Number(month.split("/")[1])}月の合計`;
  const matches = ROWS.map(([d]) => d.startsWith(month + "/"));
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        top: 650,
        width: 920,
        height: HEAD + ROW * 8,
        background: "white",
        boxShadow: "0 0 0 8px #107c41, 0 30px 60px rgba(0,0,0,0.45)",
      }}
    >
      {["", "A", "B", "", "D", "E"].map((c, i) => (
        <Cell
          key={i}
          col={i}
          row={0}
          style={{
            background: "#e8edf2",
            justifyContent: "center",
            paddingRight: 0,
            fontSize: 32,
            color: "#54627a",
          }}
        >
          {c}
        </Cell>
      ))}
      {Array.from({ length: 8 }, (_, r) => (
        <Cell
          key={r}
          col={0}
          row={r + 1}
          style={{
            background: "#e8edf2",
            justifyContent: "center",
            paddingRight: 0,
            fontSize: 30,
            color: "#54627a",
          }}
        >
          {r + 1}
        </Cell>
      ))}
      {(["日付", "売上", "月", "合計"] as const).map((t, i) => (
        <Cell
          key={t}
          col={[1, 2, 4, 5][i]}
          row={1}
          style={{
            background: GREEN,
            color: "white",
            justifyContent: "center",
            paddingRight: 0,
          }}
        >
          {t}
        </Cell>
      ))}
      {ROWS.map(([d, v], i) => {
        const order = matches.slice(0, i).filter(Boolean).length;
        const lit = matches[i] && frame >= highlightAt + order * 5;
        const bg = lit ? "#ffe98a" : "white";
        return (
          <div key={d}>
            <Cell col={1} row={i + 2} style={{ background: bg }}>
              {d}
            </Cell>
            <Cell col={2} row={i + 2} style={{ background: bg }}>
              {yen(v)}
            </Cell>
          </div>
        );
      })}
      <Cell col={4} row={2}>
        {month}/1
      </Cell>
      <Cell col={5} row={2}>
        {shown ? yen(total) : ""}
      </Cell>
      {activeCell ? (
        <div
          style={{
            position: "absolute",
            left: x(activeCell === "D2" ? 4 : 5) - 4,
            top: HEAD + ROW - 4,
            width: COLS[activeCell === "D2" ? 4 : 5] + 4,
            height: ROW + 4,
            boxSizing: "border-box",
            border: "7px solid #e5342b",
          }}
        />
      ) : null}
      {/* Enlarged result, sitting in the empty part of the sheet */}
      <div
        style={{
          position: "absolute",
          left: x(4) + 6,
          top: HEAD + ROW * 3 + 10,
          width: 398,
          height: 290,
          background: shown ? GREEN : "#eef2f6",
          color: shown ? "white" : "#8b97a8",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 900,
          scale: still || !shown ? 1 : 0.8 + pop * 0.2,
          boxShadow: shown ? "0 14px 30px rgba(0,0,0,0.35)" : "none",
        }}
      >
        <div style={{ fontSize: 48 }}>{label}</div>
        <div style={{ fontSize: 92, lineHeight: 1.25, whiteSpace: "nowrap" }}>
          {shown ? yen(total) : "？"}
          {shown ? <span style={{ fontSize: 52 }}>円</span> : null}
        </div>
      </div>
    </div>
  );
};

const Mark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    style={{
      background: "linear-gradient(transparent 58%, #ffe04d 58%)",
      fontWeight: 900,
    }}
  >
    {children}
  </span>
);

const PromptCard: React.FC = () => {
  const pop = usePop(0);
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        top: 650,
        width: 920,
        boxSizing: "border-box",
        padding: "46px 52px 50px",
        background: "white",
        color: INK,
        borderRadius: 36,
        boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
        scale: 0.92 + pop * 0.08,
        fontSize: 58,
        fontWeight: 700,
        lineHeight: 1.62,
      }}
    >
      <div>
        <Mark>A列が日付、B列が売上</Mark>です。
      </div>
      <div>
        <Mark>D2に月の初日</Mark>
        <span style={{ fontSize: 46 }}>（例：2026/12/1）</span>
      </div>
      <div>を入れたら、</div>
      <div>
        <Mark>その月の売上を合計</Mark>する
      </div>
      <div>Excelの式を作って</div>
    </div>
  );
};

const FormulaBar: React.FC<{ from: number }> = ({ from }) => {
  const frame = useCurrentFrame();
  const chars = Math.floor(
    interpolate(frame, [from, from + 26], [0, FORMULA.length], clamp),
  );
  return (
    <div
      style={{
        position: "absolute",
        top: 278,
        left: 80,
        width: 920,
        height: 310,
        boxSizing: "border-box",
        padding: "28px 40px",
        background: "#081432",
        border: `6px solid ${YELLOW}`,
        color: "white",
      }}
    >
      <div style={{ fontSize: 46, fontWeight: 900, color: YELLOW }}>
        返ってきた式をE2に貼る
      </div>
      <div
        style={{
          marginTop: 14,
          fontSize: 54,
          fontWeight: 700,
          lineHeight: 1.4,
          whiteSpace: "pre",
        }}
      >
        {FORMULA.slice(0, chars)}
      </div>
    </div>
  );
};

const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({
  name,
  at,
  volume = 0.5,
}) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`excel/${name}.wav`)} volume={volume} />
  </Sequence>
);

const Vo: React.FC<{ n: number; at?: number }> = ({ n, at = 0 }) => (
  <Sequence from={at} layout="none" name={`Voice ${n}`}>
    <Audio src={staticFile(`excel/vo${n}.wav`)} />
  </Sequence>
);

export const ExcelReel: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <Background />

    <Sequence name="1 Hook"  durationInFrames={84}>
      <Title still top="Excelの関数" main="もう覚えなくていい" />
      <Sheet still month="2026/12" resultAt={-99} highlightAt={-99} />
      <Vo n={1} at={2} />
    </Sequence>

    <Sequence name="2 Goal" from={84} durationInFrames={108}>
      <Title top="この売上表から" main="月の合計を出す" />
      <Sheet month="2026/12" highlightAt={34} resultAt={78} />
      <Caption>{"12月の売上だけを\n一発で合計します"}</Caption>
      <Vo n={2} at={4} />
      <Sfx name="ding" at={78} />
    </Sequence>

    <Sequence name="3 Prompt" from={192} durationInFrames={210}>
      <Title top="ChatGPTに" main="こう送るだけ" />
      <PromptCard />
      <Caption>{"「表の形」＋「出したい答え」\nを送る"}</Caption>
      <Vo n={3} at={6} />
      <Sfx name="pop" at={0} />
    </Sequence>

    <Sequence name="4 Paste" from={402} durationInFrames={120}>
      <FormulaBar from={4} />
      <Sheet month="2026/12" highlightAt={56} resultAt={70} activeCell="E2" />
      <Caption>式を貼れば、完成！</Caption>
      <Vo n={4} at={8} />
      <Sfx name="ding" at={70} />
    </Sequence>

    <Sequence name="5 Change month" from={522} durationInFrames={105}>
      <Title top="月を変えれば" main="合計も自動で変わる" />
      <Sequence durationInFrames={40} layout="none">
        <Sheet
          still
          month="2026/12"
          highlightAt={-99}
          resultAt={-99}
          activeCell="D2"
        />
      </Sequence>
      <Sequence from={40} layout="none">
        <Sheet month="2026/11" highlightAt={0} resultAt={8} activeCell="D2" />
      </Sequence>
      <Caption>{"12月 → 11月に変えてもOK"}</Caption>
      <Vo n={5} at={4} />
      <Sfx name="pop" at={40} />
    </Sequence>

    <Sequence name="6 Save" from={627} durationInFrames={105}>
      <Title top="次に使うときのために" main="保存してね" />
      <PromptCard />
      <Caption>{"この文をChatGPTに送るだけ"}</Caption>
      <Vo n={6} at={4} />
    </Sequence>
  </AbsoluteFill>
);
