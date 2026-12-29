import { AbsoluteFill, Freeze } from "remotion";
import { BlockWorld, Theme } from "./BlockWorld";
import { FONT } from "./fonts";
import { INK, YELLOW } from "./ui";

/**
 * Story backgrounds, 1080x1920. Instagram's own UI covers roughly the top 250
 * and bottom 340px; y 940-1400 is left empty for the poll sticker.
 */
const NAVY = "#081432";

export const POLLS: {
  theme: Theme;
  kicker: string;
  line: string;
  main: string;
  foot: string;
}[] = [
  {
    theme: "day",
    kicker: "ちょこっと質問",
    line: "ChatGPT",
    main: "使ってる？",
    foot: "使ったことがなくても大丈夫！",
  },
  {
    theme: "autumn",
    kicker: "正直に教えて",
    line: "Excelの関数",
    main: "覚えてる？",
    foot: "忘れても、AIに聞けばOK",
  },
  {
    theme: "cherry",
    kicker: "どっち派？",
    line: "AIでラクに",
    main: "したいのは？",
    foot: "あなたの毎日に近いほうで",
  },
  {
    theme: "sunset",
    kicker: "コピペで使える一言5選",
    line: "どれから",
    main: "試したい？",
    foot: "くわしくはプロフィールの投稿で",
  },
  {
    theme: "snow",
    kicker: "リクエスト募集",
    line: "次に見たい",
    main: "AI活用は？",
    foot: "これからの投稿の参考にします",
  },
];

export const StoryPoll: React.FC<{ index: number }> = ({ index }) => {
  const poll = POLLS[index];
  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        fontWeight: 900,
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      <Freeze frame={index * 60}>
        <BlockWorld theme={poll.theme} />
      </Freeze>
      <div style={{ position: "absolute", top: 290, left: 0, right: 0 }}>
        <div
          style={{
            display: "inline-block",
            background: NAVY,
            color: "white",
            fontSize: 60,
            lineHeight: 1.2,
            padding: "10px 38px 18px",
          }}
        >
          {poll.kicker}
        </div>
        <div
          style={{
            color: "white",
            WebkitTextStroke: `28px ${NAVY}`,
            paintOrder: "stroke fill",
            fontSize: 160,
            lineHeight: 1.3,
          }}
        >
          {poll.line}
        </div>
        <div
          style={{
            display: "inline-block",
            background: YELLOW,
            color: INK,
            fontSize: poll.main.length > 5 ? 140 : 160,
            lineHeight: 1.2,
            padding: "4px 40px 26px",
            rotate: "-1.5deg",
          }}
        >
          {poll.main}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1420, left: 0, right: 0 }}>
        <div
          style={{
            display: "inline-block",
            background: "rgba(8,20,50,0.9)",
            color: "white",
            fontSize: 54,
            lineHeight: 1.3,
            padding: "14px 36px 22px",
          }}
        >
          {poll.foot}
        </div>
      </div>
    </AbsoluteFill>
  );
};
