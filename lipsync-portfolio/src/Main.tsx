import React from 'react';
import {AbsoluteFill, cancelRender, continueRender, delayRender, Easing, interpolate, Sequence, staticFile, useVideoConfig} from 'remotion';
import {Audio, Video} from '@remotion/media';
import {C, Captions, Check, Cue, ease, FONT, Handset, Komorebi, Logo, Mark, Phone, Rise, useT} from './ui';
import {GLYPHS} from './glyphs';

const fonts = delayRender('fonts');
Promise.all(['500', '700', '900'].map((w) => document.fonts.load(`${w} 40px "Zen Maru Gothic"`, GLYPHS)))
  .then(() => continueRender(fonts)).catch(cancelRender);

/* ---------- 人物シーン ---------- */
const Face: React.FC<{n: number; from?: number; to?: number; dur: number}> = ({n, from = 1, to = 1.05, dur}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cfc8bd', overflow: 'hidden'}}>
      <div style={{width: 1080, height: 1920, transformOrigin: '50% 34%', scale: String(interpolate(t, [0, dur], [from, to], {easing: Easing.inOut(Easing.sin)}))}}>
        <Video src={staticFile(`face${n}.mp4`)} muted style={{width: 1080, height: 1920, objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(transparent 58%, rgba(10,20,14,.55))'}} />
    </AbsoluteFill>
  );
};

const Hook = () => {
  const t = useT();
  const ringing = t > 0.25 && (t % 1.3) < 0.75;
  return (
    <>
      <Face n={1} dur={4.3} from={1.04} to={1.1} />
      <Rise at={0.15} dy={-90} style={{position: 'absolute', top: 64, left: 140, right: 140}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, background: 'rgba(255,255,255,.95)', borderRadius: 64, padding: '18px 44px 18px 20px', boxShadow: '0 20px 50px rgba(0,0,0,.25)', rotate: ringing ? `${Math.sin(t * 60) * 1.3}deg` : '0deg'}}>
          <div style={{width: 92, height: 92, borderRadius: 50, background: C.red, display: 'grid', placeItems: 'center'}}><Handset size={54} /></div>
          <div style={{color: C.ink}}>
            <div style={{fontSize: 42, fontWeight: 900, lineHeight: 1.2}}>予約のお電話</div>
            <div style={{fontSize: 30, fontWeight: 500, color: C.grey, lineHeight: 1.3}}>着信中…</div>
          </div>
        </div>
      </Rise>
      <Captions offset={0.2} cues={[[0.1, 1.38, '予約の電話で、'], [1.42, 4.2, '施術の手が\n[[止まって]]いませんか？']]} />
    </>
  );
};

const Intro = () => (
  <>
    <Face n={3} dur={6.1} from={1.1} to={1.04} />
    <Rise at={3.7} dy={60} style={{position: 'absolute', top: 1190, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#fff', borderRadius: 60, padding: '40px 60px', boxShadow: '0 30px 70px rgba(0,0,0,.35)'}}><Logo size={98} /></div>
    </Rise>
    <Captions offset={0.2} cues={[[0.1, 2.0, 'そこでご紹介したいのが'], [2.1, 6, '[[予約サービス]]']]} />
  </>
);

const Closing = () => (
  <>
    <Face n={7} dur={8.1} from={1.02} to={1.1} />
    <Captions offset={0.2} cues={[[0.1, 1.85, '電話に追われる時間を'], [1.93, 3.95, '[[目の前のお客様]]のために'], [4.04, 5.35, '[[こもれび予約]]'], [5.43, 8, 'まずは[[無料]]で\nお試しください']]} />
  </>
);

/* ---------- お悩み ---------- */
const Problem = () => {
  const t = useT();
  const o = 0.3;
  const calls = [['11:20', 1.0], ['13:05', 1.45], ['15:40', 1.9]] as const;
  const forgot = ease(t, o + 2.9, 0.5);
  return (
    <>
      <Komorebi base="#dfe3dc" strength={0.55} />
      <div style={{position: 'absolute', top: 200, left: 90, right: 90}}>
        {calls.map(([time, at], i) => (
          <Rise key={time} at={at} style={{marginBottom: 26}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 32, background: '#fff', borderRadius: 44, padding: '30px 40px', boxShadow: '0 16px 40px rgba(29,53,40,.12)'}}>
              <div style={{width: 96, height: 96, borderRadius: 30, background: C.red, display: 'grid', placeItems: 'center', flex: 'none'}}><Handset size={56} /></div>
              <div style={{flex: 1, color: C.ink, fontSize: 48, fontWeight: 900}}>不在着信</div>
              <div style={{fontSize: 42, fontWeight: 500, color: C.grey}}>{calls[i][0]}</div>
            </div>
          </Rise>
        ))}
      </div>
      <Rise at={o + 2.0} dy={80} style={{position: 'absolute', top: 810, left: 170, width: 740}}>
        <div style={{rotate: '-3deg', background: '#fbe7a1', padding: '56px 60px 60px', boxShadow: '0 30px 60px rgba(29,53,40,.2)', color: C.ink, opacity: 1 - forgot * 0.35}}>
          <div style={{fontSize: 36, fontWeight: 700, color: '#8b7430'}}>あとでやること</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 24, fontSize: 60, fontWeight: 900}}>
            <div style={{width: 58, height: 58, border: `6px solid ${C.ink}`, borderRadius: 12}} />お客様へかけ直し
          </div>
        </div>
        <div style={{position: 'absolute', right: -40, top: -46, background: C.red, color: '#fff', fontSize: 50, fontWeight: 900, padding: '12px 36px', borderRadius: 50, rotate: '5deg', opacity: forgot, scale: String(1.5 - 0.5 * forgot)}}>忘れてた！</div>
      </Rise>
      <Captions dark offset={o} cues={[[0.1, 1.95, 'お客様を[[お待たせ]]したり'], [2.03, 3.8, 'かけ直しを[[忘れたり]]'], [3.87, 7.3, '小さなお店ほど\nよくあるお悩みです']]} />
    </>
  );
};

/* ---------- 機能1: 24時間予約・自動更新 ---------- */
const AppBar: React.FC<{title: string}> = ({title}) => (
  <div style={{paddingTop: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontSize: 36, fontWeight: 900, color: C.ink, height: 70}}><Mark size={50} />{title}</div>
);
const Tap: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const t = useT();
  if (t < at - 0.5 || t > at + 0.5) return null;
  const inn = ease(t, at - 0.5, 0.45);
  const out = ease(t, at, 0.5);
  return <div style={{position: 'absolute', left: x - 45, top: y - 45, width: 90, height: 90, borderRadius: 50, background: 'rgba(29,53,40,.32)', border: '5px solid #fff', boxSizing: 'border-box', zIndex: 9, opacity: inn * (1 - out), translate: `${(1 - inn) * 90}px ${(1 - inn) * 140}px`, scale: String(1 + out * 0.7)}} />;
};
const Booking = () => {
  const t = useT();
  const o = 0.4;
  const pick = o + 2.5, done = o + 3.6, update = o + 5.5;
  const slots = ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
  const doneP = ease(t, done, 0.6) * (1 - ease(t, update - 0.45, 0.35));
  const badge = ease(t, o + 2.2, 0.5);
  return (
    <>
      <Komorebi />
      <Phone>
        <AppBar title="ご予約" />
        <div style={{padding: '48px 38px 0', color: C.ink}}>
          <div style={{fontSize: 30, fontWeight: 700, color: C.grey}}>日にち</div>
          <div style={{display: 'flex', gap: 12, marginTop: 14}}>
            {['12 木', '13 金', '14 土', '15 日'].map((d, i) => (
              <div key={d} style={{flex: 1, height: 116, borderRadius: 26, display: 'grid', placeItems: 'center', textAlign: 'center', fontSize: 38, fontWeight: 900, lineHeight: 1.15, whiteSpace: 'pre', background: i === 2 ? C.moss : C.mist, color: i === 2 ? '#fff' : C.ink}}>{d.replace(' ', '\n')}</div>
            ))}
          </div>
          <div style={{fontSize: 30, fontWeight: 700, color: C.grey, marginTop: 38}}>空き時間</div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 14}}>
            {slots.map((s, i) => {
              const sel = i === 3 && t > pick && t < update;
              const taken = i === 1 || (i === 3 && t >= update);
              const pulse = i === 3 ? ease(t, update, 0.5) * (1 - ease(t, update + 0.5, 0.6)) : 0;
              return (
                <div key={s} style={{height: 150, borderRadius: 30, boxSizing: 'border-box', border: `5px solid ${sel ? C.moss : taken ? 'transparent' : C.leaf}`, background: sel ? C.moss : taken ? '#e4e8e1' : '#fff', color: sel ? '#fff' : taken ? '#727e75' : C.ink, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: 1.2, scale: String(1 + pulse * 0.1), boxShadow: `0 0 0 ${pulse * 14}px rgba(247,201,62,.6)`}}>
                  <div style={{fontSize: 46, fontWeight: 900}}>{s}</div>
                  <div style={{fontSize: 30, fontWeight: 700}}>{sel ? '選択中' : taken ? '予約済み' : '空きあり'}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{position: 'absolute', left: 38, right: 38, top: 950, height: 130, borderRadius: 65, background: t > pick && t < update ? C.moss : '#b9c6b4', color: '#fff', fontSize: 46, fontWeight: 900, display: 'grid', placeItems: 'center'}}>この時間で予約する</div>
        <Tap at={pick} x={451} y={655} />
        <Tap at={done - 0.02} x={312} y={1015} />
        <div style={{position: 'absolute', inset: 0, background: C.mist, opacity: doneP, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 34, color: C.ink}}>
          <Check size={210} p={ease(t, done, 0.7)} />
          <div style={{fontSize: 60, fontWeight: 900}}>予約できました</div>
          <div style={{fontSize: 40, fontWeight: 700, color: C.moss}}>14日（土）14:00</div>
        </div>
      </Phone>
      <div style={{position: 'absolute', right: 50, top: 92, width: 250, height: 250, borderRadius: 130, background: C.sun, color: C.ink, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontWeight: 900, lineHeight: 1.05, opacity: badge * (1 - ease(t, update - 0.4, 0.3)), scale: String(0.5 + 0.5 * badge), rotate: `${8 - badge * 16}deg`}}>
        <div style={{fontSize: 92}}>24</div><div style={{fontSize: 44}}>時間OK</div>
      </div>
      <Rise at={o + 7.7} style={{position: 'absolute', left: 60, top: 1210}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, background: '#fff', borderRadius: 60, padding: '22px 46px 22px 24px', boxShadow: '0 24px 60px rgba(29,53,40,.25)', color: C.ink, fontSize: 50, fontWeight: 900}}><Check size={84} p={ease(t, o + 7.8, 0.6)} />二重予約なし</div>
      </Rise>
      <Captions dark offset={o} cues={[[0.1, 2.18, 'お客様は\n[[スマートフォン]]から'], [2.22, 4.95, '[[24時間いつでも]]\n予約できます'], [5.02, 7.6, '空き時間は\n[[自動で更新]]されるので'], [7.7, 10.5, '[[二重予約]]の心配も\nありません']]} />
    </>
  );
};

/* ---------- 機能2: 前日のお知らせ ---------- */
const Reminder = () => {
  const t = useT();
  const o = 0.3;
  const arrive = o + 1.9;
  const buzz = t > arrive && t < arrive + 0.45 ? Math.sin(t * 90) * 5 : 0;
  const walk = ease(t, o + 5.0, 1.4);
  return (
    <>
      <Komorebi />
      <div style={{translate: `${buzz}px 0px`, position: 'absolute', inset: 0}}>
        <Phone bg="linear-gradient(170deg,#3f6b4a,#8db36f)">
          <div style={{paddingTop: 120, textAlign: 'center', color: '#fff'}}>
            <div style={{fontSize: 38, fontWeight: 700}}>13日（金）</div>
            <div style={{fontSize: 150, fontWeight: 900, lineHeight: 1.1}}>18:00</div>
          </div>
        </Phone>
      </div>
      <Rise at={arrive} dy={-70} style={{position: 'absolute', top: 530, left: 90, right: 90}}>
        <div style={{background: '#fff', borderRadius: 50, padding: '38px 46px 44px', boxShadow: '0 34px 80px rgba(29,53,40,.35)', color: C.ink}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 36, fontWeight: 700, color: C.moss}}><Mark size={60} />こもれび予約<span style={{marginLeft: 'auto', color: C.grey, fontWeight: 500, fontSize: 32}}>たった今</span></div>
          <div style={{fontSize: 54, fontWeight: 900, marginTop: 20}}>明日のご予約のお知らせ</div>
          <div style={{fontSize: 44, fontWeight: 500, marginTop: 8}}>14日（土）14:00　カット</div>
        </div>
      </Rise>
      <Rise at={o + 4.4} style={{position: 'absolute', top: 960, left: 90, right: 90}}>
        <div style={{background: '#fff', borderRadius: 50, padding: '44px 70px 40px', boxShadow: '0 24px 60px rgba(29,53,40,.22)', color: C.ink}}>
          <div style={{position: 'relative', height: 84}}>
            <div style={{position: 'absolute', left: 42, right: 42, top: 36, height: 12, borderRadius: 6, background: C.line}} />
            <div style={{position: 'absolute', left: 42, top: 36, height: 12, borderRadius: 6, background: C.moss, width: `calc((100% - 84px) * ${walk})`}} />
            <div style={{position: 'absolute', left: 0, top: 0}}><Check size={84} p={ease(t, o + 4.6, 0.5)} /></div>
            <div style={{position: 'absolute', right: 0, top: 0, width: 84, height: 84, borderRadius: 50, background: C.line}} />
            <div style={{position: 'absolute', right: 0, top: 0}}><Check size={84} p={ease(t, o + 6.0, 0.5)} /></div>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 40, fontWeight: 900, marginTop: 16}}><span>前日 お知らせ</span><span>当日 ご来店</span></div>
        </div>
      </Rise>
      <Captions dark offset={o} cues={[[0.1, 1.2, '前日には'], [1.25, 4.3, '[[確認のお知らせ]]を\n自動でお送りします'], [4.42, 6.55, 'うっかり忘れによる\n[[キャンセル]]も'], [6.63, 8.5, '[[減らしやすく]]なります']]} />
    </>
  );
};

/* ---------- 機能3: かんたん設定 ---------- */
const typed = (s: string, t: number, at: number, cps = 14) => s.slice(0, Math.max(0, Math.floor((t - at) * cps)));
const Field: React.FC<{label: string; value: string; at: number}> = ({label, value, at}) => {
  const t = useT();
  const on = t > at - 0.1 && t < at + value.length / 14 + 0.15;
  return (
    <div style={{height: 116, borderRadius: 28, border: `5px solid ${on ? C.leaf : C.line}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 30px', fontSize: 40, fontWeight: 900, marginTop: 16, justifyContent: 'space-between'}}>
      <span>{label}</span><span style={{color: C.moss}}>{typed(value, t, at)}{on ? '|' : ''}</span>
    </div>
  );
};
const Setup = () => {
  const t = useT();
  const o = 0.3;
  const open = ease(t, o + 4.85, 0.5);
  return (
    <>
      <Komorebi />
      <Phone>
        <AppBar title="お店の設定" />
        <div style={{padding: '52px 38px 0', color: C.ink}}>
          <div style={{fontSize: 34, fontWeight: 700, color: C.moss}}>1　メニュー</div>
          <Field label="カット" value="5,000円" at={o + 1.5} />
          <Field label="カラー" value="8,000円" at={o + 2.2} />
          <div style={{fontSize: 34, fontWeight: 700, color: C.moss, marginTop: 48}}>2　営業時間</div>
          <Field label="開店" value="10:00" at={o + 2.95} />
          <Field label="閉店" value="19:00" at={o + 3.45} />
          <div style={{marginTop: 56, height: 130, borderRadius: 65, background: t > o + 4.1 ? C.moss : '#b9c6b4', color: '#fff', fontSize: 46, fontWeight: 900, display: 'grid', placeItems: 'center'}}>予約受付を始める</div>
        </div>
        <Tap at={o + 4.7} x={312} y={937} />
        <div style={{position: 'absolute', inset: 0, background: C.mist, opacity: open, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36, color: C.ink}}>
          <Check size={220} p={ease(t, o + 4.9, 0.7)} /><div style={{fontSize: 62, fontWeight: 900}}>受付スタート</div>
        </div>
      </Phone>
      <Captions dark offset={o} cues={[[0.1, 2.15, '[[難しい設定]]は\nいりません'], [2.23, 4.7, '[[メニュー]]と[[営業時間]]を\n入れるだけで'], [4.78, 6.4, '[[始められます]]']]} />
    </>
  );
};

/* ---------- エンドカード ---------- */
const End = () => {
  const t = useT();
  return (
    <>
      <Komorebi base="#dcebc9" />
      <AbsoluteFill style={{alignItems: 'center', color: C.ink, textAlign: 'center'}}>
        <div style={{marginTop: 500, scale: String(0.7 + 0.3 * ease(t, 0.05, 0.8)), opacity: ease(t, 0.05, 0.4), rotate: `${(1 - ease(t, 0.05, 0.9)) * -40}deg`}}><Mark size={260} /></div>
        <Rise at={0.3} style={{fontSize: 136, fontWeight: 900, marginTop: 30, lineHeight: 1.2}}>こもれび予約</Rise>
        <Rise at={0.6} style={{fontSize: 54, fontWeight: 700, marginTop: 24}}>電話に追われない、お店の時間を。</Rise>
        <Rise at={1.0} style={{marginTop: 80}}><div style={{background: C.moss, color: '#fff', fontSize: 58, fontWeight: 900, padding: '34px 90px', borderRadius: 90}}>無料ではじめる</div></Rise>
        <Rise at={1.4} dy={0} style={{position: 'absolute', bottom: 190, fontSize: 32, fontWeight: 500, lineHeight: 1.7}}>
          この動画は架空サービスのサンプル作品です<br />AIアバター使用　／　音声 VOICEVOX:冥鳴ひまり
        </Rise>
      </AbsoluteFill>
    </>
  );
};

/* ---------- 全体 ---------- */
const scenes: [name: string, start: number, end: number, el: React.FC][] = [
  ['冒頭の問いかけ', 0, 4.3, Hook], ['お悩み', 4.3, 11.9, Problem], ['サービス紹介', 11.9, 18, Intro], ['24時間予約', 18, 28.9, Booking],
  ['前日のお知らせ', 28.9, 37.7, Reminder], ['かんたん設定', 37.7, 44.4, Setup], ['締めのひと言', 44.4, 52.5, Closing], ['エンドカード', 52.5, 57.5, End],
];
const voice = [0.2, 4.6, 12.1, 18.4, 29.2, 38.0, 44.6];

export const Main = () => {
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{fontFamily: FONT, background: C.mist}}>
      {scenes.map(([name, a, b, El]) => (
        <Sequence key={name} name={name} from={Math.round(a * fps)} durationInFrames={Math.round((b - a) * fps)}><El /></Sequence>
      ))}
      <Sequence name="注記" durationInFrames={Math.round(52.5 * fps)}>
        <Note />
      </Sequence>
      {voice.map((s, i) => <Sequence key={i} name={`声${i + 1}`} from={Math.round(s * fps)}><Audio src={staticFile(`s${i + 1}.wav`)} /></Sequence>)}
      <Audio name="BGMと効果音" src={staticFile('music.wav')} volume={(f) => interpolate(f / fps, [52.2, 53], [0.13, 0.4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
    </AbsoluteFill>
  );
};
const Note = () => (
  <div style={{position: 'absolute', bottom: 54, left: 0, right: 0, textAlign: 'center'}}>
    <span style={{background: 'rgba(20,36,27,.55)', color: '#fff', fontSize: 26, fontWeight: 500, padding: '8px 24px', borderRadius: 30}}>架空サービスのサンプル　／　AIアバター使用　／　VOICEVOX:冥鳴ひまり</span>
  </div>
);
