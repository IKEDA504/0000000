import { AbsoluteFill, Freeze } from "remotion";
import { BlockWorld, Theme } from "./BlockWorld";
import { FONT } from "./fonts";
import { GREEN, INK, Mark, YELLOW } from "./ui";

/** Instagram carousel, 1080x1350. The profile grid trims ~34px per side. */
const NAVY = "#081432";
const TOTAL = 8;

type Tip = {
  theme: Theme;
  scene: string;
  title: string;
  ng: string;
  prompt: React.ReactNode[];
  point: string;
};

const TIPS: Tip[] = [
  {
    theme: "cherry",
    scene: "仕事",
    title: "断りメール",
    ng: "断りのメール書いて",
    prompt: [
      <>
        <Mark>取引先への</Mark>断りメールを書いて。
      </>,
      <>
        理由は<Mark>日程が合わないこと</Mark>。
      </>,
      <>
        やわらかい言い方で、<Mark>150字以内</Mark>
      </>,
    ],
    point: "相手・理由・長さを伝える",
  },
  {
    theme: "day",
    scene: "暮らし",
    title: "今日の夕食",
    ng: "夕食のおすすめは？",
    prompt: [
      <>
        <Mark>鶏むね肉、キャベツ、卵</Mark>が
      </>,
      <>
        あります。<Mark>15分で作れる</Mark>夕食を
      </>,
      <>
        <Mark>3つ</Mark>、洗い物が少ない順に教えて
      </>,
    ],
    point: "家にある物と時間を伝える",
  },
  {
    theme: "sunset",
    scene: "SNS",
    title: "投稿のネタ",
    ng: "ネタ考えて",
    prompt: [
      <>
        <Mark>30代のAI初心者</Mark>に向けた
      </>,
      <>インスタの投稿ネタを</>,
      <>
        <Mark>10個</Mark>、<Mark>悩み別に表</Mark>で出して
      </>,
    ],
    point: "誰に見せるかを先に決める",
  },
  {
    theme: "autumn",
    scene: "勉強",
    title: "難しい文章",
    ng: "これどういう意味？",
    prompt: [
      <>この文章を、</>,
      <>
        <Mark>中学生にも分かる言葉</Mark>で
      </>,
      <>
        <Mark>3行</Mark>にまとめて。
      </>,
      <>
        <Mark>難しい言葉には説明</Mark>もつけて
      </>,
    ],
    point: "文章を貼って、行数を決める",
  },
  {
    theme: "snow",
    scene: "時間",
    title: "今日の予定",
    ng: "予定を立てて",
    prompt: [
      <>
        今日やることは<Mark>〇〇と〇〇</Mark>。
      </>,
      <>
        使える時間は<Mark>3時間</Mark>です。
      </>,
      <>
        <Mark>順番と時間の目安</Mark>を表にして
      </>,
    ],
    point: "使える時間も一緒に伝える",
  },
];

const outlined = (width: number): React.CSSProperties => ({
  color: "white",
  WebkitTextStroke: `${width}px ${NAVY}`,
  paintOrder: "stroke fill",
});

const Slide: React.FC<{
  page: number;
  theme: Theme;
  next?: string;
  children: React.ReactNode;
}> = ({ page, theme, next = "次へ →", children }) => (
  <AbsoluteFill style={{ fontFamily: FONT, fontWeight: 900 }}>
    <Freeze frame={page * 45}>
      <BlockWorld theme={theme} />
    </Freeze>
    {children}
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        bottom: 48,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 38,
        lineHeight: 1.2,
      }}
    >
      <span style={outlined(10)}>@atuko_sns_ai</span>
      <span style={outlined(10)}>
        {page} / {TOTAL}
      </span>
      <span
        style={{
          background: NAVY,
          color: "white",
          padding: "10px 26px 14px",
          visibility: next ? "visible" : "hidden",
        }}
      >
        {next}
      </span>
    </div>
  </AbsoluteFill>
);

const Tape: React.FC<{ size: number; children: React.ReactNode }> = ({
  size,
  children,
}) => (
  <div
    style={{
      display: "inline-block",
      background: YELLOW,
      color: INK,
      fontSize: size,
      lineHeight: 1.2,
      padding: "4px 38px 18px",
      rotate: "-1.5deg",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

const Card: React.FC<{
  top: number;
  color: string;
  label: string;
  children: React.ReactNode;
}> = ({ top, color, label, children }) => (
  <div
    style={{
      position: "absolute",
      left: 70,
      right: 70,
      top,
      background: "white",
      color: INK,
      boxShadow: `0 0 0 8px ${color}, 0 24px 50px rgba(0,0,0,0.35)`,
    }}
  >
    <div
      style={{
        background: color,
        color: "white",
        fontSize: 42,
        lineHeight: 1.2,
        padding: "12px 34px 18px",
      }}
    >
      {label}
    </div>
    {children}
  </div>
);

const CoverSlide: React.FC = () => (
  <Slide page={1} theme="day" next="めくる →">
    <div
      style={{
        position: "absolute",
        top: 130,
        left: 0,
        right: 0,
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: NAVY,
          color: "white",
          fontSize: 58,
          lineHeight: 1.2,
          padding: "10px 36px 18px",
        }}
      >
        ChatGPTに送るだけ
      </div>
      <div style={{ ...outlined(28), fontSize: 134, lineHeight: 1.25 }}>
        コピペで使える
      </div>
      <Tape size={216}>一言5選</Tape>
    </div>
    <div
      style={{
        position: "absolute",
        top: 800,
        left: 70,
        right: 70,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 26,
      }}
    >
      {TIPS.map((t, i) => (
        <div
          key={t.title}
          style={{
            width: 430,
            boxSizing: "border-box",
            background: "white",
            color: INK,
            boxShadow: `0 0 0 6px ${GREEN}, 0 16px 30px rgba(0,0,0,0.3)`,
            fontSize: 54,
            lineHeight: 1.2,
            padding: "16px 24px 24px",
          }}
        >
          <span style={{ color: GREEN }}>{i + 1}</span> {t.title}
        </div>
      ))}
    </div>
  </Slide>
);

const TipSlide: React.FC<{ index: number }> = ({ index }) => {
  const tip = TIPS[index];
  return (
    <Slide page={index + 2} theme={tip.theme}>
      <div
        style={{
          position: "absolute",
          top: 74,
          left: 70,
          right: 70,
          display: "flex",
          alignItems: "center",
          gap: 34,
        }}
      >
        <div
          style={{
            width: 170,
            height: 170,
            flexShrink: 0,
            background: NAVY,
            color: "white",
            fontSize: 124,
            lineHeight: "156px",
            textAlign: "center",
          }}
        >
          {index + 1}
        </div>
        <div>
          <div style={{ ...outlined(12), fontSize: 48, lineHeight: 1.3 }}>
            {tip.scene}
          </div>
          <Tape size={104}>{tip.title}</Tape>
        </div>
      </div>
      <Card top={310} color="#6b7588" label="もったいない聞き方">
        <div
          style={{ fontSize: 56, lineHeight: 1.3, padding: "18px 34px 28px" }}
        >
          「{tip.ng}」
        </div>
      </Card>
      <Card top={560} color={GREEN} label="こう送る">
        <div
          style={{
            fontSize: 57,
            fontWeight: 700,
            lineHeight: 1.5,
            padding: "24px 34px 38px",
            minHeight: 345,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {tip.prompt.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      </Card>
      <div
        style={{
          position: "absolute",
          top: 1070,
          left: 62,
          right: 62,
          background: YELLOW,
          color: INK,
          textAlign: "center",
          fontSize: 54,
          lineHeight: 1.2,
          padding: "22px 20px 32px",
        }}
      >
        コツ：{tip.point}
      </div>
    </Slide>
  );
};

const FORMULA: [string, string][] = [
  ["誰に", "取引先へ／初心者向けに"],
  ["いくつ", "3つ／10個／150字以内"],
  ["どんな形", "表で／3行で／順番に"],
];

const FormulaSlide: React.FC = () => (
  <Slide page={7} theme="day">
    <div
      style={{
        position: "absolute",
        top: 90,
        left: 0,
        right: 0,
        textAlign: "center",
      }}
    >
      <div style={{ ...outlined(18), fontSize: 84, lineHeight: 1.35 }}>
        迷ったら、これだけ足す
      </div>
      <Tape size={128}>3つのコツ</Tape>
    </div>
    {FORMULA.map(([name, example], i) => (
      <Card
        key={name}
        top={440 + i * 226}
        color={GREEN}
        label={`${i + 1}. ${name}`}
      >
        <div
          style={{ fontSize: 60, lineHeight: 1.3, padding: "14px 34px 26px" }}
        >
          {example}
        </div>
      </Card>
    ))}
    <div
      style={{
        position: "absolute",
        top: 1120,
        left: 62,
        right: 62,
        background: NAVY,
        color: "white",
        textAlign: "center",
        fontSize: 42,
        lineHeight: 1.3,
        padding: "16px 20px 24px",
      }}
    >
      名前や会社の情報は入れないでね
    </div>
  </Slide>
);

const VoteSlide: React.FC = () => (
  <Slide page={8} theme="sunset" next="">
    <div
      style={{
        position: "absolute",
        top: 90,
        left: 0,
        right: 0,
        textAlign: "center",
      }}
    >
      <div style={{ ...outlined(18), fontSize: 90, lineHeight: 1.35 }}>
        どれから試す？
      </div>
      <Tape size={112}>番号をコメント</Tape>
    </div>
    <div style={{ position: "absolute", top: 408, left: 70, right: 70 }}>
      {TIPS.map((t, i) => (
        <div
          key={t.title}
          style={{
            display: "flex",
            alignItems: "center",
            background: "white",
            color: INK,
            marginBottom: 14,
            fontSize: 56,
            lineHeight: 1.2,
            boxShadow: "0 12px 26px rgba(0,0,0,0.3)",
          }}
        >
          <div
            style={{
              width: 108,
              textAlign: "center",
              background: GREEN,
              color: "white",
              fontSize: 58,
              padding: "8px 0 16px",
              marginRight: 34,
            }}
          >
            {i + 1}
          </div>
          {t.title}
        </div>
      ))}
    </div>
    <div
      style={{
        position: "absolute",
        top: 1026,
        left: 70,
        right: 70,
        background: NAVY,
        color: "white",
        textAlign: "center",
        fontSize: 56,
        lineHeight: 1.45,
        padding: "22px 20px 34px",
      }}
    >
      使うときのために<span style={{ color: YELLOW }}>保存</span>してね
      <div style={{ fontSize: 42 }}>コピペ用の文はキャプションにあります</div>
    </div>
  </Slide>
);

export const Carousel: React.FC<{ page: number }> = ({ page }) => {
  if (page === 1) return <CoverSlide />;
  if (page === 7) return <FormulaSlide />;
  if (page === 8) return <VoteSlide />;
  return <TipSlide index={page - 2} />;
};
