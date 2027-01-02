import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const C = {ink: '#1d3528', moss: '#3f6b4a', leaf: '#8db36f', mist: '#edf3e4', sun: '#f7c93e', red: '#d9573f', grey: '#7d8a80', line: '#d5dfcd'};
export const FONT = '"Zen Maru Gothic", sans-serif';

/** 現在のシーン内の秒数 */
export const useT = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps;
};
/** t秒時点から d 秒かけて 0→1 */
export const ease = (now: number, t: number, d = 0.45) =>
  interpolate(now, [t, t + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)});

/** 下から現れる */
export const Rise: React.FC<{at: number; dy?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, dy = 40, style, children}) => {
  const p = ease(useT(), at);
  return <div style={{opacity: p, translate: `0px ${(1 - p) * dy}px`, ...style}}>{children}</div>;
};

/** 木漏れ日の背景 */
export const Komorebi: React.FC<{base?: string; dot?: string; strength?: number}> = ({base = C.mist, dot = '#ffffff', strength = 1}) => {
  const t = useT();
  const spots = Array.from({length: 16}, (_, i) => ({
    x: (i * 397) % 1080, y: (i * 701) % 1920, r: 90 + ((i * 53) % 150), s: 0.35 + ((i * 31) % 10) / 14,
  }));
  return (
    <AbsoluteFill style={{background: base, overflow: 'hidden'}}>
      {spots.map((s, i) => (
        <div key={i} style={{
          position: 'absolute', left: s.x - s.r, top: s.y - s.r, width: s.r * 2, height: s.r * 1.7, borderRadius: '50%', background: dot,
          opacity: strength * (0.3 + 0.22 * Math.sin(t * s.s * 1.6 + i)), filter: 'blur(22px)',
          translate: `${Math.sin(t * s.s + i) * 26}px ${Math.cos(t * s.s * 0.8 + i * 2) * 18}px`, rotate: `${-24 + i * 3}deg`,
        }} />
      ))}
    </AbsoluteFill>
  );
};

export const Mark: React.FC<{size: number; leaf?: string}> = ({size, leaf = C.moss}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="64" cy="36" r="24" fill={C.sun} />
    <path d="M12 86 C8 44 34 24 74 30 C76 70 52 92 12 86 Z" fill={leaf} />
    <path d="M14 85 C30 66 42 54 60 43" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" fill="none" />
  </svg>
);

export const Logo: React.FC<{size?: number; color?: string}> = ({size = 84, color = C.ink}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: size * 0.22, color, fontSize: size, fontWeight: 900, letterSpacing: '0.02em', whiteSpace: 'nowrap', lineHeight: 1}}>
    <Mark size={size * 1.2} />こもれび予約
  </div>
);

export type Cue = [start: number, end: number, text: string];
/** テロップ。[[語]] が強調、\n が改行 */
export const Captions: React.FC<{cues: Cue[]; offset: number; dark?: boolean; top?: number}> = ({cues, offset, dark, top = 1420}) => {
  const t = useT() - offset;
  const cue = cues.find(([a, b]) => t >= a && t < b);
  if (!cue) return null;
  const p = ease(t, cue[0], 0.22);
  return (
    <div style={{
      position: 'absolute', left: 40, right: 40, top, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      fontSize: 68, fontWeight: 900, lineHeight: 1.42, whiteSpace: 'pre', opacity: p, translate: `0px ${(1 - p) * 14}px`,
      color: dark ? C.ink : '#fff', textShadow: dark ? 'none' : '0 3px 18px rgba(0,0,0,.65), 0 0 4px rgba(0,0,0,.5)',
    }}>
      <div>{cue[2].split(/(\[\[.*?\]\])/).map((s, i) => s.startsWith('[[')
        ? <span key={i} style={dark ? {background: `linear-gradient(transparent 62%, ${C.sun} 62%)`} : {color: C.sun}}>{s.slice(2, -2)}</span>
        : s)}</div>
    </div>
  );
};

export const Phone: React.FC<{at?: number; children: React.ReactNode; bg?: string}> = ({at = 0, children, bg = '#fff'}) => {
  const p = ease(useT(), at, 0.7);
  return (
    <div style={{
      position: 'absolute', left: 210, top: 150, width: 660, height: 1220, borderRadius: 84, background: C.ink, padding: 18, boxSizing: 'border-box',
      boxShadow: '0 50px 90px rgba(29,53,40,.28)', translate: `0px ${(1 - p) * 260}px`, opacity: p,
    }}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 68, background: bg, overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 20, left: 232, width: 160, height: 36, borderRadius: 20, background: C.ink, zIndex: 5}} />
        {children}
      </div>
    </div>
  );
};

export const Check: React.FC<{size: number; p: number; bg?: string}> = ({size, p, bg = C.moss}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{scale: String(0.6 + 0.4 * p), opacity: Math.min(1, p * 3)}}>
    <circle cx="50" cy="50" r="48" fill={bg} />
    <path d="M28 52 L44 67 L73 36" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="70" strokeDashoffset={70 * (1 - p)} />
  </svg>
);

export const Handset: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
  </svg>
);
