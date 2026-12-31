import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, spring, interpolate, delayRender, continueRender, Easing} from 'remotion';
import '@fontsource/noto-sans-jp/japanese-900.css';
import '@fontsource/noto-sans-jp/latin-900.css';
import '@fontsource/yusei-magic/japanese-400.css';
import '@fontsource/yusei-magic/latin-400.css';
import '@fontsource/shippori-mincho/japanese-700.css';
import '@fontsource/shippori-mincho/latin-700.css';
import cues from './cues.json';

// ---- フォントを読み込み終えてから描画する
const all = cues.map((c) => c.lines.join('') + c.say).join('') + 'AIっぽい読むのやめた例文赤ペン原因直しコツ毎日続けることが大切です継ポイントまとめ注意重要結多すぎ誰決句体験足す保存済送信0123456789';
const h = delayRender('fonts');
Promise.all(['900 40px "Noto Sans JP"', '400 40px "Yusei Magic"', '700 40px "Shippori Mincho"'].map((f) => document.fonts.load(f, all))).then(() => continueRender(h));

const PAPER = '#F6F1E3', LINE = '#DCD2B8', INK = '#24211C', RED = '#D92B1F', BLUE = '#1C58C9', YEL = '#FFDB4D';
const SANS = '"Noto Sans JP"', PEN = '"Yusei Magic"', MIN = '"Shippori Mincho"';

// ---- cues.json の f（フレーム数）だけで全体の時間が決まる
let t = 0;
const timed = cues.map((c) => { const o = {...c, from: t}; t += c.f; return o; });
export const TOTAL = t;
const scenes = [];
timed.forEach((c) => { const l = scenes[scenes.length - 1]; if (l && l.id === c.scene) { l.dur += c.f; l.beats.push(c.from - l.from); } else scenes.push({id: c.scene, from: c.from, dur: c.f, beats: [0]}); });

const pop = (f, at = 0, damping = 13) => spring({frame: f - at, fps: 30, config: {damping, stiffness: 190, mass: 0.7}});
const prog = (f, at, d) => interpolate(f, [at, at + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});

const Stroke = ({d, p, color = RED, w = 12, style}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible', ...style}}>
    {p > 0 && <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />}
  </svg>
);
const At = ({x = 0, y, w = 1080, children, style}) => <div style={{position: 'absolute', left: x, top: y, width: w, ...style}}>{children}</div>;
const Pen = ({children, size = 80, color = RED, style}) => <div style={{fontFamily: PEN, fontSize: size, color, lineHeight: 1.2, whiteSpace: 'nowrap', ...style}}>{children}</div>;

const Paper = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: PAPER}}>
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE} 3px, transparent 3px)`, backgroundSize: '100% 120px', backgroundPositionY: 60 - f * 0.25}} />
    <div style={{position: 'absolute', left: 58, top: 0, width: 4, height: 1920, background: '#E9A79F'}} />
  </AbsoluteFill>;
};

// ---- 各シーン（図は y=200〜980 を80px下げて配置、テロップは中心 y=1250（65%））
const Hook = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [8, 14], [1.9, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad)});
  const shake = f >= 14 && f < 24 ? Math.sin(f * 2.6) * (24 - f) * 1.4 : 0;
  return <AbsoluteFill style={{transform: `translate(${shake}px,${-shake / 2}px)`}}>
    <At y={470} style={{textAlign: 'center', fontFamily: MIN, fontWeight: 700, fontSize: 158, color: INK, lineHeight: 1.2}}>そのAI文章</At>
    <At y={790} style={{display: 'flex', justifyContent: 'center', opacity: f >= 8 ? 1 : 0, transform: `scale(${s}) rotate(-6deg)`}}>
      <div style={{border: `16px solid ${RED}`, borderRadius: 26, padding: '20px 44px 30px', fontFamily: SANS, fontWeight: 900, fontSize: 156, color: RED, lineHeight: 1.15, background: PAPER, whiteSpace: 'nowrap'}}>バレてます</div>
    </At>
    <Stroke d="M170 672 C 400 700, 700 650, 915 676" p={prog(f, 0, 8)} />
  </AbsoluteFill>;
};

const Bubble = ({x, y, at, children, side = 'l', rot}) => {
  const f = useCurrentFrame(); const s = pop(f, at);
  return <div style={{position: 'absolute', left: x, top: y, transform: `scale(${s}) rotate(${rot}deg)`, transformOrigin: side === 'l' ? '0 100%' : '100% 100%', background: INK, color: '#fff', fontFamily: SANS, fontWeight: 900, fontSize: 58, padding: '20px 36px 24px', borderRadius: side === 'l' ? '34px 34px 34px 4px' : '34px 34px 4px 34px', whiteSpace: 'nowrap'}}>{children}</div>;
};
const Notice = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <At x={170} y={260} w={740} style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 24, padding: 48, boxSizing: 'border-box', height: 520, transform: `rotate(-1.5deg) scale(${interpolate(pop(f), [0, 1], [0.94, 1])})`}}>
      <div style={{fontFamily: MIN, fontWeight: 700, fontSize: 54, color: INK, marginBottom: 34}}>続けることが大切です</div>
      {[1, 0.92, 0.97, 0.85, 0.6].map((w, i) => <div key={i} style={{height: 20, width: `${w * 100}%`, background: '#D9D5CB', borderRadius: 10, marginBottom: 30}} />)}
    </At>
    <Bubble x={96} y={560} at={8} rot={-3}>AIっぽい…</Bubble>
    <Bubble x={560} y={690} at={18} side="r" rot={2}>読むのやめた</Bubble>
    <Bubble x={150} y={840} at={28} rot={1}>あ、これAIだ</Bubble>
  </AbsoluteFill>;
};
const Three = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <Stroke w={64} p={prog(f, 0, 18)} d="M350 330 C 480 200, 760 250, 700 450 C 670 560, 560 580, 500 575 C 640 560, 790 640, 730 800 C 670 950, 430 950, 340 830" />
  </AbsoluteFill>;
};
const Label = ({n, children}) => {
  const f = useCurrentFrame(); const s = pop(f, 0);
  return <At x={96} y={215} style={{display: 'flex', alignItems: 'center', gap: 28, transform: `translateX(${(1 - s) * -80}px)`, opacity: Math.min(1, s * 2)}}>
    <div style={{width: 120, height: 120, borderRadius: 60, background: RED, color: '#fff', fontFamily: SANS, fontWeight: 900, fontSize: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 6, boxSizing: 'border-box'}}>{n}</div>
    <Pen size={76}>{children}</Pen>
  </At>;
};
const doc = {fontFamily: MIN, fontWeight: 700, color: INK, fontSize: 88, lineHeight: 1.7, whiteSpace: 'nowrap'};
const R1 = ({beats}) => {
  const f = useCurrentFrame(); const b = beats[1] ?? 60;
  return <AbsoluteFill>
    <Label n="1">決まり文句</Label>
    <At x={120} y={430} style={doc}>いかがでしたか？<br />ぜひ参考に<br />してみてください！</At>
    <Stroke p={prog(f, 26, 12)} d="M112 512 C 300 490, 600 530, 838 504" />
    <Stroke p={prog(f, b, 9)} d="M112 660 C 260 640, 420 676, 568 654" />
    <Stroke p={prog(f, b + 8, 10)} d="M112 810 C 330 790, 640 828, 920 800" />
    <At x={640} y={590} style={{transform: `scale(${pop(f, b + 18)}) rotate(-8deg)`, transformOrigin: '0 50%'}}><Pen size={92}>見飽きた！</Pen></At>
  </AbsoluteFill>;
};
const R2 = ({beats}) => {
  const f = useCurrentFrame(); const b = beats[1] ?? 55;
  return <AbsoluteFill>
    <Label n="2">ふわっとした話</Label>
    <At x={120} y={450} style={doc}>
      {['毎日コツコツ', '続けることが大切'].map((l, j) => <div key={j}>{[...l].map((c, i) => <span key={i} style={{display: 'inline-block', transform: `translateY(${Math.sin((f + i * 5 + j * 9) / 7) * 14 * prog(f, 10, 20)}px)`, opacity: 1 - 0.45 * prog(f, 14, 30)}}>{c}</span>)}</div>)}
    </At>
    <Stroke p={prog(f, b - 12, 14)} d="M84 610 C 70 370, 985 360, 992 600 C 1000 850, 90 860, 84 640" />
    <At x={420} y={850} style={{transform: `scale(${pop(f, b)}) rotate(-5deg)`, transformOrigin: '30% 50%'}}><Pen size={112}>誰の話？</Pen></At>
  </AbsoluteFill>;
};
const R3 = () => {
  const f = useCurrentFrame(); const items = ['■ 重要ポイント', '・まとめ①', '・まとめ②', '■ 注意ポイント', '・まとめ③', '・まとめ④', '■ 最重要ポイント'];
  return <AbsoluteFill>
    <Label n="3">太字と箇条書き</Label>
    <At x={120} y={385}>{items.map((s, i) => { const p = pop(f, 6 + i * 5, 16); return <div key={i} style={{fontFamily: SANS, fontWeight: 900, fontSize: s[0] === '■' ? 64 : 54, color: INK, lineHeight: '84px', paddingLeft: s[0] === '■' ? 0 : 50, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 120}px)`, whiteSpace: 'nowrap'}}>{s}</div>; })}</At>
    <Stroke w={16} p={prog(f, 44, 8)} d="M130 420 L 740 950" /><Stroke w={16} p={prog(f, 50, 8)} d="M740 420 L 130 950" />
    <At x={620} y={560} style={{transform: `scale(${pop(f, 56)}) rotate(-8deg)`}}><Pen size={104}>多すぎ！</Pen></At>
  </AbsoluteFill>;
};
const PenIcon = ({color}) => <svg width="620" height="620" viewBox="0 0 200 200"><g transform="rotate(45 100 100)"><rect x="82" y="8" width="36" height="24" rx="6" fill={INK} /><rect x="82" y="36" width="36" height="104" fill={color} /><path d="M82 140 L118 140 L100 184 Z" fill="#EBD3A6" /><path d="M93 167 L107 167 L100 184 Z" fill={color} /></g></svg>;
const Turn = () => {
  const f = useCurrentFrame(); const r = interpolate(prog(f, 6, 16), [0, 1], [0, 360]);
  return <AbsoluteFill><At y={300} style={{textAlign: 'center', transform: `rotate(${r}deg) scale(${1 + 0.12 * Math.sin(prog(f, 6, 16) * Math.PI)})`, transformOrigin: '540px 310px'}}><PenIcon color={f < 14 ? RED : BLUE} /></At></AbsoluteFill>;
};
const Fix = ({beats}) => {
  const f = useCurrentFrame(); const [, b1 = 60, b2 = 110] = beats; const txt = '昨日、3回失敗しました。';
  const n = Math.floor(interpolate(f, [b1 - 4, b1 + 26], [0, txt.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return <AbsoluteFill>
    <At x={120} y={255} style={{transform: `translateX(${(1 - pop(f)) * -60}px)`}}><Pen size={80} color={BLUE}>体験を1つ足す</Pen></At>
    <At x={120} y={400} style={doc}>毎日コツコツ</At>
    <At x={120} y={790} style={doc}>続けることが大切</At>
    <Stroke color={BLUE} p={prog(f, 20, 14)} d="M100 700 L 100 600 L 136 600 M 100 700 L 100 790 L 136 790" />
    {f < b1 - 4 && f > 30 && <At x={170} y={645} w={6} style={{height: 100, background: BLUE, opacity: Math.floor(f / 8) % 2 ? 1 : 0}} />}
    <At x={160} y={632}><Pen size={76} color={BLUE}>{txt.slice(0, n)}</Pen></At>
    <Stroke color={YEL} w={34} style={{mixBlendMode: 'multiply'}} p={prog(f, b2, 16)} d="M165 725 C 400 715, 700 735, 985 722" />
  </AbsoluteFill>;
};
const Prompt = ({beats}) => {
  const f = useCurrentFrame(); const [, b1 = 55, b2 = 100] = beats;
  const type = (s, at, d) => s.slice(0, Math.floor(interpolate(f, [at, at + d], [0, s.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));
  const a = '決まり文句は禁止。', b = '私の体験を1つ', c = '質問してから書いて';
  const done = pop(f, b2 + 52);
  return <AbsoluteFill><div style={{position: 'absolute', left: 90, top: 260, width: 900, height: 680, background: INK, borderRadius: 48, transform: `scale(${interpolate(pop(f), [0, 1], [0.85, 1])})`, opacity: prog(f, 0, 5), boxSizing: 'border-box', padding: '56px 60px'}}>
    <Pen size={62} color={YEL}>AIへの頼み方</Pen>
    <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 78, lineHeight: 1.55, color: '#fff', marginTop: 26, whiteSpace: 'nowrap'}}>
      <div style={{height: 121}}>{type(a, b1, 26)}</div><div style={{height: 121}}>{type(b, b2, 22)}</div><div style={{height: 121}}>{type(c, b2 + 22, 28)}</div>
    </div>
    <div style={{position: 'absolute', right: 48, bottom: 44, width: 108, height: 108, borderRadius: 54, background: BLUE, transform: `scale(${1 + 0.18 * Math.sin(Math.min(1, done) * Math.PI)})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <svg width="56" height="56" viewBox="0 0 24 24"><path d="M12 20V5M5 11l7-7 7 7" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
  </div></AbsoluteFill>;
};
const Save = ({beats}) => {
  const f = useCurrentFrame(); const b = beats[1] ?? 50; const fill = pop(f, b, 9);
  return <AbsoluteFill>
    {['決まり文句を消す', '体験を1つ足す', '太字を減らす'].map((s, i) => <React.Fragment key={s}>
      <At x={240} y={265 + i * 150} style={{opacity: prog(f, i * 7, 6), transform: `translateX(${(1 - pop(f, i * 7)) * 80}px)`, fontFamily: SANS, fontWeight: 900, fontSize: 80, color: INK, whiteSpace: 'nowrap'}}>{s}</At>
      <Stroke color={BLUE} w={18} p={prog(f, 10 + i * 9, 8)} d={`M112 ${325 + i * 150} L 146 ${360 + i * 150} L 206 ${285 + i * 150}`} /></React.Fragment>)}
    <At y={735} style={{textAlign: 'center', transform: `scale(${f < b ? 1 : 0.7 + 0.3 * fill})`, transformOrigin: '540px 125px'}}>
      <svg width="250" height="250" viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4.6L6 21z" fill={f >= b ? YEL : 'none'} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" /></svg></At>
  </AbsoluteFill>;
};
const MAP = {hook: Hook, notice: Notice, three: Three, r1: R1, r2: R2, r3: R3, turn: Turn, fix: Fix, prompt: Prompt, save: Save};

// ---- テロップ：*強調* で囲んだ語だけ黄色・大きく
const Line = ({s}) => <div style={{whiteSpace: 'nowrap', lineHeight: 1.22}}>{s.split('*').map((p, i) => p && <span key={i} style={i % 2 ? {color: YEL, fontSize: 100} : null}>{p}</span>)}</div>;
const Caption = ({lines}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 0, width: 1080, top: 1250, transform: `translateY(-50%) scale(${interpolate(f, [0, 4], [0.92, 1], {extrapolateRight: 'clamp'})})`, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 82, color: '#fff', WebkitTextStroke: `22px ${INK}`, paintOrder: 'stroke fill', strokeLinejoin: 'round'}}>{lines.map((l, i) => <Line key={i} s={l} />)}</div>;
};
// ---- 下部：3つの原因のどこにいるかを示す
const Tracker = () => {
  const f = useCurrentFrame(); const st = (id) => scenes.find((s) => s.id === id).from; const a = st('three'), z = st('turn');
  if (f < a || f >= z) return null;
  return <At y={1440} style={{display: 'flex', justifyContent: 'center', gap: 44}}>{['r1', 'r2', 'r3'].map((id, i) => { const on = f >= st(id); return <div key={id} style={{width: 92, height: 92, borderRadius: 46, border: `6px solid ${RED}`, background: on ? RED : PAPER, color: on ? '#fff' : RED, fontFamily: SANS, fontWeight: 900, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(f, a + 6 + i * 5) * (on ? 1 + 0.25 * Math.max(0, 1 - (f - st(id)) / 10) : 1)})`}}>{i + 1}</div>; })}</At>;
};

export const Main = () => <AbsoluteFill>
  <Paper />
  {scenes.map((s) => { const C = MAP[s.id]; return <Sequence key={s.id} from={s.from} durationInFrames={s.dur}><AbsoluteFill style={{transform: 'translateY(80px)'}}><C beats={s.beats} /></AbsoluteFill></Sequence>; })}
  <Tracker />
  {timed.map((c, i) => c.lines.length > 0 && <Sequence key={i} from={c.from} durationInFrames={c.f}><Caption lines={c.lines} /></Sequence>)}
</AbsoluteFill>;
