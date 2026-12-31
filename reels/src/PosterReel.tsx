import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { BlockWorld } from "./BlockWorld";
import { FONT } from "./fonts";
import {
  Caption,
  clamp,
  INK,
  Mark,
  PromptCard,
  Sfx,
  Title,
  Vo,
  YELLOW,
} from "./ui";

const W = 570;
const H = 756;

/** Shows `from`, then wipes to `to`, starting `start` percent across. */
export const Wipe: React.FC<{
  from: string;
  to: string;
  at: number;
  start?: number;
  end?: number;
}> = ({ from, to, at, start = 0, end = 100 }) => {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [at, at + 16], [start, end], clamp);
  const image = {
    width: W,
    height: H,
    position: "absolute",
    objectFit: "cover",
  } as const;
  return (
    <div
      style={{
        position: "absolute",
        left: (1080 - W) / 2,
        top: 640,
        width: W,
        height: H,
        overflow: "hidden",
        boxShadow: "0 0 0 12px white, 0 30px 60px rgba(0,0,0,0.5)",
      }}
    >
      <Img src={staticFile(from)} style={image} />
      <Img
        src={staticFile(to)}
        style={{ ...image, clipPath: `inset(0 0 0 ${100 - split}%)` }}
      />
      {split > 0 && split < 100 ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: `${100 - split}%`,
            width: 10,
            height: H,
            marginLeft: -5,
            background: YELLOW,
          }}
        />
      ) : null}
    </div>
  );
};

const PosterPrompt: React.FC = () => (
  <PromptCard fontSize={56}>
    <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
      <Img
        src={staticFile("poster/base.jpg")}
        style={{ width: 150, height: 199, objectFit: "cover" }}
      />
      <div>
        この写真を
        <br />
        <Mark>映画ポスター風</Mark>にして
      </div>
    </div>
    <div style={{ marginTop: 16 }}>
      <Mark>顔はそのまま</Mark>、
    </div>
    <div>
      背景は<Mark>夕焼けの街</Mark>、
    </div>
    <div>縦長、文字は入れないで</div>
  </PromptCard>
);

const Swap: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const rainy = frame >= at;
  return (
    <div
      style={{
        position: "absolute",
        top: 1440,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 24,
        fontSize: 56,
        fontWeight: 900,
      }}
    >
      {[
        ["夕焼けの街", !rainy],
        ["雨の夜の街", rainy],
      ].map(([label, active]) => (
        <div
          key={String(label)}
          style={{
            padding: "12px 30px 18px",
            background: active ? YELLOW : "rgba(8,20,50,0.88)",
            color: active ? INK : "white",
          }}
        >
          {label}
        </div>
      ))}
    </div>
  );
};

export const PosterReel: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <BlockWorld theme="sunset" />

    <Sequence name="1 Hook" durationInFrames={104}>
      <Title still top="写真1枚＋この一言で" main="こうなる" />
      <Wipe from="poster/base.jpg" to="poster/sunset.jpg" at={42} start={50} />
      <Caption top={1440}>映画のポスターみたいに</Caption>
      <Vo reel="poster" n={1} at={2} />
      <Sfx name="ding" at={56} />
    </Sequence>

    <Sequence name="2 Before" from={104} durationInFrames={82}>
      <Title top="元の写真は" main="ふつうの1枚" />
      <Wipe from="poster/base.jpg" to="poster/sunset.jpg" at={58} />
      <Vo reel="poster" n={2} at={4} />
    </Sequence>

    <Sequence name="3 Prompt" from={186} durationInFrames={210}>
      <Title top="ChatGPTに写真をのせて" main="こう送るだけ" />
      <PosterPrompt />
      <Vo reel="poster" n={3} at={6} />
      <Sfx name="pop" at={0} />
    </Sequence>

    <Sequence name="4 Variation" from={396} durationInFrames={136}>
      <Title top="背景の言葉を変えると" main="雰囲気も変わる" />
      <Wipe from="poster/sunset.jpg" to="poster/rain.jpg" at={40} />
      <Swap at={48} />
      <Vo reel="poster" n={4} at={4} />
      <Sfx name="ding" at={48} />
    </Sequence>

    <Sequence name="5 Save" from={532} durationInFrames={110}>
      <Title top="お気に入りの写真で" main="保存して試してね" />
      <PosterPrompt />
      <Vo reel="poster" n={5} at={4} />
    </Sequence>
  </AbsoluteFill>
);
