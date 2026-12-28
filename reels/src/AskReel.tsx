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

// Fictional shop sales. Every figure quoted in an answer is derived from here.
const MONTHS = ["10月", "11月", "12月"];
const SALES: [string, number[]][] = [
  ["コーヒー", [82000, 85000, 88000]],
  ["ケーキ", [40000, 52000, 71000]],
  ["サンド", [56000, 47000, 38000]],
];
const yen = (n: number) => Math.round(n).toLocaleString("en-US");
const monthly = MONTHS.map((_, m) => SALES.reduce((s, r) => s + r[1][m], 0));
const total = monthly.reduce((a, b) => a + b, 0);
const change = (v: number[]) => Math.round((v[2] / v[0] - 1) * 100);
const cakeTimes = (SALES[1][1][2] / SALES[1][1][0]).toFixed(1);

const Table: React.FC<{ top: number }> = ({ top }) => (
  <Panel top={top}>
    {[["商品", ...MONTHS], ...SALES.map(([n, v]) => [n, ...v.map(yen)])].map(
      (row, r) => (
        <div key={r} style={{ display: "flex" }}>
          {row.map((cell, c) => (
            <div
              key={c}
              style={{
                width: c === 0 ? 260 : 220,
                height: 76,
                boxSizing: "border-box",
                padding: "0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: c === 0 ? "flex-start" : "flex-end",
                background: r === 0 ? GREEN : "white",
                color: r === 0 ? "white" : INK,
                borderRight: "2px solid #d5dbe3",
                borderBottom: "2px solid #d5dbe3",
                fontSize: 42,
                fontWeight: 700,
              }}
            >
              {cell}
            </div>
          ))}
        </div>
      ),
    )}
  </Panel>
);

export const Asked: React.FC<{ color: string; children: React.ReactNode }> = ({
  color,
  children,
}) => (
  <div
    style={{
      background: color,
      color: "white",
      padding: "14px 34px 20px",
      fontSize: 48,
      fontWeight: 900,
    }}
  >
    {children}
  </div>
);

const Reveal: React.FC<{ at: number; children: React.ReactNode }> = ({
  at,
  children,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ visibility: frame >= at ? "visible" : "hidden" }}>
      {children}
    </div>
  );
};

const AskPrompt: React.FC = () => (
  <PromptCard fontSize={53}>
    <div>この売上表から</div>
    <div>
      <Mark>分かることを3つ</Mark>、
    </div>
    <div>
      <Mark>初心者にも分かる言葉</Mark>で教えて。
    </div>
    <div>
      最後に、<Mark>次にやることを1つ</Mark>
    </div>
    <div>提案して</div>
  </PromptCard>
);

const FINDINGS = [
  `ケーキが2か月で約${cakeTimes}倍に増えた`,
  `サンドは約${-change(SALES[2][1])}%減った`,
  `全体の売上は約${change(monthly)}%増えた`,
];

export const AskReel: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <BlockWorld theme="autumn" />

    <Sequence name="1 Hook" durationInFrames={130}>
      <Title still top="同じ表でもAIの答えは" main="聞き方で変わる" />
      <Panel top={650} border="#6b7588">
        <Asked color="#6b7588">「分析して」</Asked>
        <div
          style={{ padding: "22px 34px 28px", fontSize: 54, fontWeight: 900 }}
        >
          合計と平均だけ…
        </div>
      </Panel>
      <Panel top={940}>
        <Asked color={GREEN}>この聞き方だと</Asked>
        <div
          style={{
            padding: "26px 34px 34px",
            fontSize: 62,
            fontWeight: 900,
            lineHeight: 1.5,
          }}
        >
          <Mark>分かること3つ</Mark>
          <br />＋<Mark>次にやること</Mark>
        </div>
      </Panel>
      <Caption>何て聞けばいい？</Caption>
      <Vo reel="ask" n={1} at={2} />
    </Sequence>

    <Sequence name="2 Vague" from={130} durationInFrames={168}>
      <Title top="「分析して」だけだと" main="数字が並ぶだけ" />
      <Table top={640} />
      <Panel top={984} border="#6b7588">
        <Asked color="#6b7588">AIの答え</Asked>
        <div
          style={{
            padding: "20px 34px 28px",
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.6,
          }}
        >
          <Reveal at={58}>・3か月の合計：{yen(total)}円</Reveal>
          <Reveal at={72}>・1か月の平均：{yen(total / 3)}円</Reveal>
          <Reveal at={86}>・いちばん売れた商品：コーヒー</Reveal>
        </div>
      </Panel>
      <Caption top={1392}>…で、どうすればいい？</Caption>
      <Note top={1528}>※架空のデータ・回答例です</Note>
      <Vo reel="ask" n={2} at={4} />
    </Sequence>

    <Sequence name="3 Prompt" from={298} durationInFrames={190}>
      <Title top="表と一緒に" main="こう聞いてみて" />
      <AskPrompt />
      <Caption>数・相手・次の一手を入れる</Caption>
      <Vo reel="ask" n={3} at={6} />
      <Sfx name="pop" at={0} />
    </Sequence>

    <Sequence name="4 Better" from={488} durationInFrames={180}>
      <Title top="分かることと" main="次にやることまで" />
      <Panel top={650}>
        <Asked color={GREEN}>AIの答え</Asked>
        <div
          style={{
            padding: "26px 34px 30px",
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.75,
          }}
        >
          {FINDINGS.map((f, i) => (
            <Reveal key={f} at={6 + i * 14}>
              {i + 1}. {f}
            </Reveal>
          ))}
          <Reveal at={56}>
            <div
              style={{
                marginTop: 26,
                padding: "18px 28px 24px",
                background: "#ffe98a",
                fontWeight: 900,
                fontSize: 50,
                lineHeight: 1.5,
              }}
            >
              次にやること
              <br />
              ケーキとコーヒーのセットを試す
            </div>
          </Reveal>
        </div>
      </Panel>
      <Note top={1330}>※架空のデータ・回答例です</Note>
      <Vo reel="ask" n={4} at={4} />
      <Sfx name="ding" at={56} />
    </Sequence>

    <Sequence name="5 Save" from={668} durationInFrames={110}>
      <Title top="次に表を渡すときに" main="保存してね" />
      <AskPrompt />
      <Caption>この文を表と一緒に送るだけ</Caption>
      <Vo reel="ask" n={5} at={4} />
    </Sequence>
  </AbsoluteFill>
);
