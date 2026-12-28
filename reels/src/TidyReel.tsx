import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { BlockWorld } from "./BlockWorld";
import { FONT } from "./fonts";
import {
  Caption,
  GREEN,
  INK,
  Mark,
  Note,
  Panel,
  PromptCard,
  Sfx,
  Title,
  Vo,
} from "./ui";

// Fictional names and amounts. BEFORE[i] and AFTER[i] are the same record.
export const BEFORE = [
  ["12/1", "田中 太郎", "3,200"],
  ["2026.12.3", "佐藤　花子", "4,500"],
  ["12月3日", "佐藤花子", "4,500"],
  ["2026-12-5", "鈴木 一郎", "2,800"],
  ["12/8", "高橋 美咲", "6,100"],
];
export const AFTER = [
  ["2026/12/01", "田中太郎", "3,200", ""],
  ["2026/12/03", "佐藤花子", "4,500", "重複？"],
  ["2026/12/03", "佐藤花子", "4,500", "重複？"],
  ["2026/12/05", "鈴木一郎", "2,800", ""],
  ["2026/12/08", "高橋美咲", "6,100", ""],
];

export const Table: React.FC<{
  rows: string[][];
  top: number;
  tidy?: boolean;
  rowHeight?: number;
  /** Frames at which dates, names and duplicates get marked. */
  markAt?: [number, number, number];
}> = ({ rows, top, tidy, rowHeight = 70, markAt }) => {
  const frame = useCurrentFrame();
  const head = ["日付", "名前", "金額", ...(tidy ? ["印"] : [])];
  const widths = tidy ? [290, 260, 190, 180] : [330, 340, 250];
  const color = tidy ? GREEN : "#b3402f";
  return (
    <Panel top={top} border={color}>
      {[head, ...rows].map((row, r) => (
        <div key={r} style={{ display: "flex" }}>
          {row.map((cell, c) => {
            const isRow = r > 0;
            const duplicate = r === 2 || r === 3;
            const flagged =
              isRow &&
              ((markAt &&
                ((c === 0 && frame >= markAt[0]) ||
                  (c === 1 && frame >= markAt[1]) ||
                  (duplicate && frame >= markAt[2]))) ||
                (tidy && duplicate && c === 3));
            return (
              <div
                key={c}
                style={{
                  width: widths[c],
                  height: rowHeight,
                  boxSizing: "border-box",
                  padding: "0 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent:
                    c === 2 || (!tidy && r % 2 === 0 && isRow && c === 0)
                      ? "flex-end"
                      : "flex-start",
                  background: !isRow
                    ? color
                    : flagged
                      ? duplicate && (tidy || (markAt && frame >= markAt[2]))
                        ? "#ffab9c"
                        : "#ffe3dd"
                      : "white",
                  color: !isRow ? "white" : flagged ? "#b3261e" : INK,
                  borderRight: "2px solid #d5dbe3",
                  borderBottom: "2px solid #d5dbe3",
                  fontSize: 42,
                  fontWeight: 700,
                  whiteSpace: "pre",
                }}
              >
                {cell}
              </div>
            );
          })}
        </div>
      ))}
    </Panel>
  );
};

const TidyPrompt: React.FC = () => (
  <PromptCard fontSize={55}>
    <div>この表を整えて。</div>
    <div>
      日付は<Mark>2026/12/01の形</Mark>、
    </div>
    <div>
      名前の<Mark>空白は削除</Mark>、
    </div>
    <div>
      重複は<Mark>消さずに印</Mark>をつけて。
    </div>
    <div>
      最後に<Mark>変更した所を一覧</Mark>にして
    </div>
  </PromptCard>
);

export const TidyReel: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <BlockWorld theme="cherry" />

    <Sequence name="1 Hook" durationInFrames={122}>
      <Title still top="ぐちゃぐちゃの表が" main="一言でこうなる" />
      <Table rows={BEFORE} top={640} rowHeight={62} />
      <div
        style={{
          position: "absolute",
          top: 1012,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "white",
          fontSize: 80,
          lineHeight: 1,
          fontWeight: 900,
          WebkitTextStroke: "16px #081432",
          paintOrder: "stroke fill",
        }}
      >
        ↓
      </div>
      <Table rows={AFTER} top={1110} rowHeight={62} tidy />
      <Vo reel="tidy" n={1} at={2} />
    </Sequence>

    <Sequence name="2 Problems" from={122} durationInFrames={108}>
      <Title top="日付も名前もバラバラ" main="同じ行まである" />
      <Table rows={BEFORE} top={660} rowHeight={106} markAt={[8, 26, 62]} />
      <Vo reel="tidy" n={2} at={4} />
      <Sfx name="pop" at={8} />
      <Sfx name="pop" at={26} />
      <Sfx name="pop" at={62} />
    </Sequence>

    <Sequence name="3 Prompt" from={230} durationInFrames={210}>
      <Title top="AIに表をのせて" main="こう送るだけ" />
      <TidyPrompt />
      <Caption>「消さずに印」がポイント</Caption>
      <Vo reel="tidy" n={3} at={6} />
      <Sfx name="pop" at={0} />
    </Sequence>

    <Sequence name="4 Result" from={440} durationInFrames={160}>
      <Title top="直した所の一覧で" main="確認もラク" />
      <Table rows={AFTER} top={640} tidy />
      <Panel
        top={1092}
        style={{ padding: "18px 34px 26px", fontSize: 46, lineHeight: 1.55 }}
      >
        <div style={{ fontWeight: 900, color: GREEN }}>変更した所</div>
        <div style={{ fontWeight: 700 }}>・日付：5件の形をそろえた</div>
        <div style={{ fontWeight: 700 }}>・名前：4件の空白を削除</div>
        <div style={{ fontWeight: 700 }}>・重複の可能性：1組に印</div>
      </Panel>
      <Note top={1456}>※架空のデータ・回答例です</Note>
      <Vo reel="tidy" n={4} at={4} />
      <Sfx name="ding" at={0} />
    </Sequence>

    <Sequence name="5 Save" from={600} durationInFrames={110}>
      <Title top="表の整理で困ったときに" main="保存してね" />
      <TidyPrompt />
      <Caption>元の表はコピーを残してね</Caption>
      <Vo reel="tidy" n={5} at={4} />
    </Sequence>
  </AbsoluteFill>
);
