import { Audio } from "@remotion/media";
import {
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";

export const YELLOW = "#ffd83d";
export const GREEN = "#107c41";
export const INK = "#14213d";

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** 0 → 1 with a small overshoot, starting at `at`. */
export const usePop = (at: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [at, at + 10], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.34, 1.5, 0.64, 1),
  });
};

export const Title: React.FC<{
  top: string;
  main: string;
  still?: boolean;
}> = ({ top, main, still }) => {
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

export const Caption: React.FC<{ children: React.ReactNode; top?: number }> = ({
  children,
  top = 1418,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 60,
      right: 60,
      textAlign: "center",
    }}
  >
    <div
      style={{
        display: "inline-block",
        padding: "14px 34px 20px",
        background: "rgba(8,20,50,0.88)",
        color: "white",
        fontSize: 56,
        fontWeight: 900,
        lineHeight: 1.4,
        whiteSpace: "pre-line",
      }}
    >
      {children}
    </div>
  </div>
);

export const Mark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    style={{
      background: "linear-gradient(transparent 58%, #ffe04d 58%)",
      fontWeight: 900,
    }}
  >
    {children}
  </span>
);

export const PromptCard: React.FC<{
  children: React.ReactNode;
  fontSize?: number;
}> = ({ children, fontSize = 58 }) => {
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
        fontSize,
        fontWeight: 700,
        lineHeight: 1.62,
      }}
    >
      {children}
    </div>
  );
};

export const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({
  name,
  at,
  volume = 0.5,
}) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
  </Sequence>
);

export const Vo: React.FC<{ reel: string; n: number; at?: number }> = ({
  reel,
  n,
  at = 0,
}) => (
  <Sequence from={at} layout="none" name={`Voice ${n}`}>
    <Audio src={staticFile(`${reel}/vo${n}.wav`)} />
  </Sequence>
);

/** Small print under the content of scenes that show an AI answer. */
export const Note: React.FC<{ children: React.ReactNode; top: number }> = ({
  children,
  top,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 80,
      right: 80,
      textAlign: "center",
      color: "white",
      fontSize: 34,
      fontWeight: 700,
      WebkitTextStroke: "10px #081432",
      paintOrder: "stroke fill",
    }}
  >
    {children}
  </div>
);

/** White panel in the content area. */
export const Panel: React.FC<{
  children: React.ReactNode;
  top?: number;
  height?: number;
  border?: string;
  style?: React.CSSProperties;
}> = ({ children, top = 650, height, border = GREEN, style }) => (
  <div
    style={{
      position: "absolute",
      left: 80,
      top,
      width: 920,
      height,
      boxSizing: "border-box",
      background: "white",
      color: INK,
      boxShadow: `0 0 0 8px ${border}, 0 30px 60px rgba(0,0,0,0.4)`,
      ...style,
    }}
  >
    {children}
  </div>
);
