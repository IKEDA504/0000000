import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { BlockWorld } from "./BlockWorld";
import { FONT } from "./fonts";
import {
  Caption,
  clamp,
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

// A fictional 24-page handout.
const PAGES = 24;
const POINTS: [string, number][] = [
  ["4月から申請はアプリだけ", 3],
  ["締め切りは毎月25日", 8],
  ["領収書は写真でOK", 15],
];
const TODO: [string, number] = ["3月中にアプリを登録する", 20];
const FACTS = new Map<number, string>([
  ...POINTS.map(([t, p]) => [p, t] as [number, string]),
  [TODO[1], TODO[0]],
]);

export const Page: React.FC<{ n: number; width: number }> = ({ n, width }) => {
  const u = width / 100;
  return (
    <div
      style={{
        position: "relative",
        width,
        height: u * 132,
        boxSizing: "border-box",
        padding: u * 9,
        background: "white",
        color: INK,
        boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
      }}
    >
      <div style={{ fontSize: u * 6.4, fontWeight: 900, height: u * 14 }}>
        {FACTS.get(n) ?? "経費精算の新しいルール"}
      </div>
      {Array.from({ length: 13 }, (_, i) => (
        <div
          key={i}
          style={{
            height: u * 2.6,
            marginBottom: u * 4.4,
            width: `${[100, 94, 98, 60, 100, 91, 97, 100, 52, 96, 100, 93, 70][(i + n) % 13]}%`,
            background: "#c3cbd6",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          right: u * 7,
          bottom: u * 4,
          fontSize: u * 6,
          fontWeight: 700,
          color: "#54627a",
        }}
      >
        {n} / {PAGES}
      </div>
    </div>
  );
};

const Scroller: React.FC = () => {
  const frame = useCurrentFrame();
  const step = 540 * 1.32 + 30;
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        top: 640,
        width: 920,
        height: 760,
        overflow: "hidden",
        background: "#4a5568",
        boxShadow: `0 0 0 8px ${GREEN}, 0 30px 60px rgba(0,0,0,0.4)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 190,
          top: 30,
          translate: `0px ${interpolate(frame, [0, 78], [0, -step * (PAGES - 1)], { ...clamp, easing: Easing.bezier(0.45, 0, 0.35, 1) })}px`,
        }}
      >
        {Array.from({ length: PAGES }, (_, i) => (
          <div key={i} style={{ marginBottom: 30 }}>
            <Page n={i + 1} width={540} />
          </div>
        ))}
      </div>
    </div>
  );
};

const PageTag: React.FC<{ n: number }> = ({ n }) => (
  <span
    style={{
      display: "inline-block",
      padding: "0 18px 4px",
      marginLeft: 18,
      background: "#ffe04d",
      fontWeight: 900,
      fontSize: 42,
      whiteSpace: "nowrap",
    }}
  >
    {n}ページ
  </span>
);

const Summary: React.FC<{ still?: boolean; top?: number }> = ({
  still,
  top = 650,
}) => {
  const frame = useCurrentFrame();
  const show = (at: number) =>
    ({ visibility: still || frame >= at ? "visible" : "hidden" }) as const;
  return (
    <Panel top={top}>
      <div
        style={{
          background: GREEN,
          color: "white",
          padding: "14px 34px 20px",
          fontSize: 50,
          fontWeight: 900,
        }}
      >
        要点3つ
      </div>
      <div style={{ padding: "20px 34px 28px", fontSize: 48, fontWeight: 700 }}>
        {POINTS.map(([text, page], i) => (
          <div key={text} style={{ lineHeight: 1.85, ...show(6 + i * 14) }}>
            {i + 1}. {text}
            <PageTag n={page} />
          </div>
        ))}
        <div
          style={{
            marginTop: 20,
            padding: "14px 24px 20px",
            background: "#e6f4ec",
            lineHeight: 1.55,
            fontWeight: 900,
            ...show(52),
          }}
        >
          やること
          <br />
          {TODO[0]}
          <PageTag n={TODO[1]} />
        </div>
      </div>
    </Panel>
  );
};

const PdfPrompt: React.FC = () => (
  <PromptCard>
    <div>
      このPDFの<Mark>要点を3つ</Mark>に
    </div>
    <div>まとめて。</div>
    <div>
      それぞれ<Mark>根拠のページ番号</Mark>と、
    </div>
    <div>
      <Mark>私がやるべきこと</Mark>も書いて
    </div>
  </PromptCard>
);

export const Stack: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: 0 }}>
    {[5, 4, 3, 2, 1, 0].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: 90 + i * 20,
          top: 690 - i * 12,
          rotate: `${i * 1.6 - 3}deg`,
        }}
      >
        <Page n={i + 1} width={330} />
      </div>
    ))}
  </div>
);

export const PdfReel: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <BlockWorld theme="snow" />

    <Sequence name="1 Hook" durationInFrames={118}>
      <Title still top="24ページのPDF" main="全部読まなくていい" />
      <Stack />
      <Panel
        top={760}
        style={{ left: 560, width: 440, padding: "20px 30px 30px" }}
      >
        <div style={{ fontSize: 52, fontWeight: 900, color: GREEN }}>
          要点は3つ
        </div>
        {["申請はアプリ", "締切は25日", "領収書は写真"].map((t, i) => (
          <div
            key={t}
            style={{ fontSize: 50, fontWeight: 900, lineHeight: 1.75 }}
          >
            {i + 1}. {t}
          </div>
        ))}
      </Panel>
      <Caption>AIなら、一言でこうなる</Caption>
      <Vo reel="pdf" n={1} at={2} />
    </Sequence>

    <Sequence name="2 Document" from={118} durationInFrames={92}>
      <Title top="この長い資料を" main="要点3つにする" />
      <Scroller />
      <Vo reel="pdf" n={2} at={4} />
    </Sequence>

    <Sequence name="3 Prompt" from={210} durationInFrames={200}>
      <Title top="AIにPDFをのせて" main="こう送るだけ" />
      <PdfPrompt />
      <Caption>「ページ番号」がポイント</Caption>
      <Vo reel="pdf" n={3} at={6} />
      <Sfx name="pop" at={0} />
    </Sequence>

    <Sequence name="4 Answer" from={410} durationInFrames={175}>
      <Title top="ページ番号つきで" main="確認もすぐできる" />
      <Summary />
      <Note top={1330}>※架空の資料・回答例です</Note>
      <Vo reel="pdf" n={4} at={4} />
      <Sfx name="ding" at={52} />
    </Sequence>

    <Sequence name="5 Save" from={585} durationInFrames={110}>
      <Title top="長い資料が来たときに" main="保存してね" />
      <PdfPrompt />
      <Caption>{"大事な所は\n元のページを確認しよう"}</Caption>
      <Vo reel="pdf" n={5} at={4} />
    </Sequence>
  </AbsoluteFill>
);
