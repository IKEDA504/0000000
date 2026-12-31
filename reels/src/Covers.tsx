import { AbsoluteFill, Img, staticFile } from "remotion";
import { Asked } from "./AskReel";
import { BlockWorld, Theme } from "./BlockWorld";
import { Sheet } from "./ExcelReel";
import { FONT } from "./fonts";
import { Stack } from "./PdfReel";
import { AFTER, BEFORE, Table } from "./TidyReel";
import { GREEN, INK, Mark, Panel, YELLOW } from "./ui";

/**
 * Reel covers, 1080x1920. The profile grid crops to the middle 3:4
 * (y 240-1680), so everything important stays between y 290 and y 1630.
 */
const Cover: React.FC<{
  theme: Theme;
  kicker: string;
  lines: [string, string];
  size?: number;
  children: React.ReactNode;
}> = ({ theme, kicker, lines, size = 150, children }) => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <BlockWorld theme={theme} />
    <div
      style={{
        position: "absolute",
        top: 290,
        left: 30,
        right: 30,
        textAlign: "center",
        fontWeight: 900,
        whiteSpace: "nowrap",
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "6px 36px 14px",
          background: "#081432",
          color: "white",
          fontSize: 62,
          lineHeight: 1.25,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          marginTop: 12,
          color: "white",
          fontSize: size,
          lineHeight: 1.2,
          WebkitTextStroke: "26px #081432",
          paintOrder: "stroke fill",
        }}
      >
        {lines[0]}
      </div>
      <div
        style={{
          display: "inline-block",
          marginTop: 10,
          padding: "2px 36px 18px",
          background: YELLOW,
          color: INK,
          fontSize: size,
          lineHeight: 1.2,
          rotate: "-1.5deg",
        }}
      >
        {lines[1]}
      </div>
    </div>
    {children}
  </AbsoluteFill>
);

export const ExcelCover: React.FC = () => (
  <Cover
    theme="day"
    kicker="ChatGPT × Excel"
    lines={["Excelの関数", "覚えなくてOK"]}
    size={138}
  >
    <div style={{ position: "absolute", inset: 0, translate: "0px 230px" }}>
      <Sheet month="2026/12" resultAt={-100} highlightAt={-100} still />
    </div>
  </Cover>
);

const Photo: React.FC<{
  name: string;
  label: string;
  side: "left" | "right";
}> = ({ name, label, side }) => (
  <div style={{ position: "absolute", top: 880, [side]: 60, width: 460 }}>
    <Img
      src={staticFile(name)}
      style={{
        width: 460,
        height: 611,
        display: "block",
        boxShadow: "0 0 0 12px white, 0 30px 60px rgba(0,0,0,0.5)",
      }}
    />
    <div
      style={{
        marginTop: 34,
        textAlign: "center",
        color: "white",
        fontSize: 60,
        lineHeight: 1.2,
        fontWeight: 900,
        WebkitTextStroke: "14px #081432",
        paintOrder: "stroke fill",
      }}
    >
      {label}
    </div>
  </div>
);

export const PosterCover: React.FC = () => (
  <Cover
    theme="sunset"
    kicker="ChatGPTに一言送るだけ"
    lines={["写真1枚が", "映画ポスター"]}
  >
    <Photo name="poster/base.jpg" label="元の写真" side="left" />
    <Photo name="poster/sunset.jpg" label="一言でこう" side="right" />
  </Cover>
);

export const AskCover: React.FC = () => (
  <Cover
    theme="autumn"
    kicker="AIの答えが変わる"
    lines={["「分析して」", "だけは損"]}
  >
    <Panel top={890} border="#6b7588">
      <Asked color="#6b7588">「分析して」だけ</Asked>
      <div style={{ padding: "22px 34px 30px", fontSize: 64, fontWeight: 900 }}>
        合計と平均だけ…
      </div>
    </Panel>
    <Panel top={1210}>
      <Asked color={GREEN}>聞き方を変えると</Asked>
      <div
        style={{
          padding: "24px 34px 36px",
          fontSize: 76,
          fontWeight: 900,
          lineHeight: 1.45,
        }}
      >
        <Mark>分かること3つ</Mark>
        <br />＋<Mark>次にやること</Mark>
      </div>
    </Panel>
  </Cover>
);

export const PdfCover: React.FC = () => (
  <Cover
    theme="snow"
    kicker="AIに一言送るだけ"
    lines={["長いPDFを", "要点3つに"]}
  >
    <div
      style={{
        position: "absolute",
        left: -50,
        top: 60,
        scale: "1.25",
        transformOrigin: "90px 690px",
      }}
    >
      <div style={{ translate: "0px 170px" }}>
        <Stack />
      </div>
    </div>
    <Panel
      top={1090}
      style={{ left: 520, width: 500, padding: "24px 34px 36px" }}
    >
      <div style={{ fontSize: 62, fontWeight: 900, color: GREEN }}>
        要点は3つ
      </div>
      {["申請はアプリ", "締切は25日", "領収書は写真"].map((t, i) => (
        <div
          key={t}
          style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.75 }}
        >
          {i + 1}. {t}
        </div>
      ))}
    </Panel>
  </Cover>
);

export const TidyCover: React.FC = () => (
  <Cover
    theme="cherry"
    kicker="AIに一言送るだけ"
    lines={["ぐちゃぐちゃの表", "一瞬で整う"]}
    size={122}
  >
    <Table rows={BEFORE} top={820} rowHeight={60} />
    <div
      style={{
        position: "absolute",
        top: 1182,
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
    <Table rows={AFTER} top={1272} rowHeight={60} tidy />
  </Cover>
);

export const KimonoCover: React.FC = () => (
  <Cover
    theme="snow"
    kicker="写真1枚をChatGPTに"
    lines={["着てないのに", "晴れ着姿"]}
  >
    <Photo name="poster/base.jpg" label="元の写真" side="left" />
    <Photo name="kimono/shrine.jpg" label="一言でこう" side="right" />
  </Cover>
);
