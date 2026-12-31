import {
  AbsoluteFill,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { BlockWorld } from "./BlockWorld";
import { FONT } from "./fonts";
import { Wipe } from "./PosterReel";
import { Caption, Mark, Note, PromptCard, Sfx, Title, Vo } from "./ui";

/** Scene lengths in frames; set these to the narration lengths plus a pad. */
const LENGTHS = [66, 66, 180, 96, 78];
const START = LENGTHS.map((_, i) =>
  LENGTHS.slice(0, i).reduce((a, b) => a + b, 0),
);
export const KIMONO_FRAMES = LENGTHS.reduce((a, b) => a + b, 0);

const BASE = "poster/base.jpg";

const Line: React.FC<{ at: number; children: React.ReactNode }> = ({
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

const KimonoPrompt: React.FC = () => (
  <PromptCard fontSize={56}>
    <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
      <Img
        src={staticFile(BASE)}
        style={{ width: 150, height: 199, objectFit: "cover" }}
      />
      <div>
        この写真の服を
        <br />
        <Mark>晴れ着の着物</Mark>に変えて。
      </div>
    </div>
    <div style={{ marginTop: 16 }}>
      <Line at={24}>
        <Mark>顔はそのまま</Mark>、
      </Line>
      <Line at={48}>
        背景は<Mark>雪の神社</Mark>、
      </Line>
      <Line at={72}>縦長、文字は入れないで</Line>
    </div>
  </PromptCard>
);

export const KimonoReel: React.FC<{
  shrine: string;
  plum: string;
  voice: boolean;
}> = ({ shrine, plum, voice }) => {
  const vo = (n: number, at = 3) =>
    voice ? <Vo reel="kimono" n={n} at={at} /> : null;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <BlockWorld theme="snow" />
      <Sequence name="1 Hook" durationInFrames={LENGTHS[0]}>
        <Title still top="この晴れ着、実は" main="着てません" />
        <Wipe from={BASE} to={shrine} at={20} start={50} />
        <Caption top={1440}>写真1枚から、AIで</Caption>
        {vo(1, 2)}
        <Sfx name="ding" at={34} />
      </Sequence>
      <Sequence name="2 Before" from={START[1]} durationInFrames={LENGTHS[1]}>
        <Title top="もとは" main="ふつうの1枚" />
        <Wipe from={BASE} to={shrine} at={48} />
        <Note top={1440}>※人物はAIで作った架空の人物です</Note>
        {vo(2)}
      </Sequence>
      <Sequence name="3 Prompt" from={START[2]} durationInFrames={LENGTHS[2]}>
        <Title top="ChatGPTに写真をのせて" main="こう送るだけ" />
        <KimonoPrompt />
        {vo(3)}
        <Sfx name="pop" at={0} />
        <Sfx name="pop" at={24} />
        <Sfx name="pop" at={48} />
        <Sfx name="pop" at={72} />
      </Sequence>
      <Sequence
        name="4 Variation"
        from={START[3]}
        durationInFrames={LENGTHS[3]}
      >
        <Title top="背景を変えると" main="別の1枚に" />
        <Wipe from={shrine} to={plum} at={30} />
        <Caption top={1440}>「雪の神社」→「梅の庭」</Caption>
        {vo(4)}
        <Sfx name="ding" at={40} />
      </Sequence>
      <Sequence name="5 Send" from={START[4]} durationInFrames={LENGTHS[4]}>
        <Title top="一緒に撮りたい人に" main="送ってね" />
        {/* Ends on the half-and-half frame the reel opens with, so it loops. */}
        <Wipe from={BASE} to={shrine} at={58} start={100} end={50} />
        <Caption top={1440}>指示文はキャプションに</Caption>
        {vo(5)}
      </Sequence>
    </AbsoluteFill>
  );
};
