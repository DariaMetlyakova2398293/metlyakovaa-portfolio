import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, Sequence, Easing, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const PINK = '#FFE1E5';
const WINE = '#2E0306';
const text = {margin: 0, fontFamily: 'Inter, sans-serif', fontWeight: 400, letterSpacing: '-0.045em', lineHeight: 1, color: PINK};

const ramp = (f, from, len, easing = Easing.out(Easing.cubic)) =>
  interpolate(f, [from, from + len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const useSpring = (delay, config = {damping: 14, stiffness: 150}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config});
};

const Photo = ({src, left, width, zoom = 1, style}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: '#140406'}}>
    <Img src={staticFile(src)} style={{position: 'absolute', left, top: 0, width, height: 1920, objectFit: 'cover', transform: `scale(${zoom})`, ...style}} />
  </AbsoluteFill>
);
const Shade = ({from = 800, strength = 0.97}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: from, bottom: 0, background: `linear-gradient(180deg, rgba(20,4,6,0) 0%, rgba(20,4,6,${strength * 0.7}) 40%, rgba(20,4,6,${strength}) 100%)`}} />
);

// Hand-drawn loop around a word, drawn on over time.
const Loop = ({w, h, p}) => {
  const k = (n) => n.toFixed(1);
  const X = (x) => k((x * w) / 100);
  const Y = (y) => k((y * h) / 50);
  const d = `M${X(10)} ${Y(30)} C${X(4)} ${Y(12)} ${X(38)} ${Y(3)} ${X(68)} ${Y(5)} C${X(94)} ${Y(7)} ${X(101)} ${Y(28)} ${X(84)} ${Y(40)} C${X(64)} ${Y(52)} ${X(20)} ${Y(50)} ${X(7)} ${Y(37)} C${X(-1)} ${Y(27)} ${X(18)} ${Y(9)} ${X(46)} ${Y(6)}`;
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: '50%', top: '54%', marginLeft: -w / 2, marginTop: -h / 2, overflow: 'visible', opacity: p > 0 ? 1 : 0}}>
      <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={PINK} strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
};
const Spark = ({x, y, s, delay = 0}) => {
  const f = useCurrentFrame();
  const p = useSpring(delay);
  return (
    <svg viewBox="0 0 40 40" style={{position: 'absolute', left: x, top: y, width: s, height: s, transform: `scale(${p * (1 + 0.1 * Math.sin((f + x) / 9))}) rotate(${Math.sin((f + y) / 22) * 14}deg)`}}>
      <path d="M20 3 C21 15 25 19 37 20 C25 21 21 25 20 37 C19 25 15 21 3 20 C15 19 19 15 20 3 Z" fill="none" stroke={PINK} strokeWidth={2.2} strokeLinejoin="round" />
    </svg>
  );
};
const Clip = ({style}) => (
  <svg viewBox="0 0 40 90" style={{position: 'absolute', width: 46, height: 100, overflow: 'visible', ...style}}>
    <path d="M14 70 V20 a8 8 0 0 1 16 0 V74 a13 13 0 0 1 -26 0 V14 a10 10 0 0 1 20 0" fill="none" stroke="#9C9C9C" strokeWidth={3.5} strokeLinecap="round" />
  </svg>
);
const Stamp = ({children, style}) => (
  <div style={{padding: 12, background: 'radial-gradient(circle, #FFFFFF 10.6px, rgba(255,255,255,0) 11.4px) 0 0 / 24px 24px round', filter: 'drop-shadow(0 18px 40px rgba(30,0,0,0.4))', ...style}}>
    <div style={{background: '#fff', borderRadius: 8, padding: 24}}>{children}</div>
  </div>
);

const Leaf = ({month, day, style}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: '#B3141C', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, sans-serif', lineHeight: 1, ...style}}>
    <span style={{fontSize: 30, fontWeight: 500, letterSpacing: '0.06em', color: PINK}}>{month}</span>
    <span style={{fontSize: 88, fontWeight: 600, color: '#fff'}}>{day}</span>
  </div>
);

const Cover = () => {
  const f = useCurrentFrame();
  const tear = ramp(f, 20, 16, Easing.in(Easing.quad));
  const hit = f > 33 ? Math.exp(-(f - 33) / 5) * Math.sin((f - 33) / 1.6) : 0;
  return (
    <AbsoluteFill>
      <Photo src="eiffel.jpg" left={-330} width={1440} zoom={1.02 + f * 0.0006} />
      <Shade from={820} />
      <div style={{position: 'absolute', left: 110, top: 1075, transform: `rotate(${-2 + hit * 2}deg)`}}>
        <Stamp style={{width: 804}}>
          <div style={{display: 'flex', gap: 32, alignItems: 'center'}}>
            <div style={{position: 'relative', width: 160, height: 160, flex: 'none'}}>
              <Leaf month="ЯНВ" day="1" />
              <Leaf month="ДЕК" day="31" style={{background: '#7A0C12', transformOrigin: '20% 0%', transform: `translate(${tear * 90}px, ${tear * 620}px) rotate(${tear * 70}deg)`, opacity: 1 - ramp(f, 31, 5)}} />
            </div>
            <div>
              <p style={{margin: 0, fontFamily: 'Inter', fontWeight: 600, fontSize: 48, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#1A1A1A'}}>новый календарь</p>
              <p style={{margin: '10px 0 0', fontFamily: 'Inter', fontSize: 37, lineHeight: 1.2, color: '#6B6B6B'}}>страница 1 из 365</p>
            </div>
          </div>
        </Stamp>
        <Clip style={{left: 40, top: -46, transform: 'rotate(-20deg)'}} />
      </div>
      <p style={{...text, position: 'absolute', left: 80, top: 1370, fontSize: 158}}>
        (<span style={{position: 'relative', display: 'inline-block'}}>1 января<Loop w={690} h={205} p={ramp(f, 38, 16)} /></span>)
      </p>
      <Spark x={110} y={960} s={60} delay={36} />
      <Spark x={930} y={1010} s={44} delay={41} />
    </AbsoluteFill>
  );
};

const PLAN = [
  ['начать новую жизнь', 'доесть оливье'],
  ['встать в 7:00', 'встать'],
  ['выйти на пробежку', 'дойти до холодильника'],
  ['ответить всем в чатах', '«и тебя с новым!»'],
];
const STEP = 46;
const FIRST = 32;
const Item = ({i, was, now}) => {
  const f = useCurrentFrame();
  const t = FIRST + i * STEP;
  const inn = useSpring(6 + i * 4, {damping: 18, stiffness: 140});
  const strike = ramp(f, t, 9, Easing.inOut(Easing.quad));
  const pop = useSpring(t + 11, {damping: 11, stiffness: 190});
  return (
    <div style={{position: 'absolute', left: 80, top: 510 + i * 248, opacity: inn, transform: `translateY(${(1 - inn) * 50}px)`}}>
      <span style={{...text, position: 'relative', display: 'inline-block', fontSize: 70, lineHeight: 1.15, whiteSpace: 'nowrap', opacity: 1 - strike * 0.5}}>
        {was}
        <span style={{position: 'absolute', left: -10, right: -10, top: '54%', height: 6, borderRadius: 3, background: PINK, transformOrigin: '0 50%', transform: `rotate(-1deg) scaleX(${strike})`}} />
      </span>
      <div style={{marginTop: 6, transformOrigin: '0 50%', transform: `scale(${pop}) rotate(${i % 2 ? 1 : -1.5}deg)`}}>
        <span style={{...text, display: 'inline-block', fontSize: 70, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#7A0C12', background: '#FFC9D0', padding: '4px 24px 10px'}}>{now}</span>
      </div>
    </div>
  );
};
const Plan = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo src="eiffel.jpg" left={-330} width={1440} zoom={1.1} style={{filter: `blur(${interpolate(f, [0, 10], [0, 16], {extrapolateRight: 'clamp'})}px) brightness(0.3)`}} />
      <AbsoluteFill style={{background: WINE, opacity: 0.6 * ramp(f, 0, 10)}} />
      <p style={{...text, position: 'absolute', left: 80, top: 330, fontSize: 112, opacity: ramp(f, 0, 8)}}>план на сегодня:</p>
      {PLAN.map(([was, now], i) => <Item key={was} i={i} was={was} now={now} />)}
      <Spark x={930} y={250} s={56} delay={8} />
    </AbsoluteFill>
  );
};

const CARDS = [
  ['suitcase.jpg', 'на переезды', -5, '82% 74%', 1.55],
  ['stage.jpg', 'на сцену', 4, '50% 52%', 1],
  ['selfie.jpg', 'на себя', -2, '50% 30%', 1],
];
const Days = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: WINE}}>
      <p style={{...text, position: 'absolute', left: 80, top: 290, fontSize: 84, opacity: ramp(f, 0, 6)}}>но впереди ещё</p>
      <p style={{...text, position: 'absolute', left: 74, top: 375, fontSize: 190, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}>
        {Math.round(364 * ramp(f, 0, 24))} дня
      </p>
      {CARDS.map(([src, label, rot, origin, zoom], i) => <Card key={src} {...{src, label, rot, origin, zoom}} delay={10 + i * 28} i={i} />)}
      <Spark x={920} y={300} s={60} delay={20} />
    </AbsoluteFill>
  );
};
const Card = ({src, label, rot, origin, zoom, delay, i}) => {
  const p = useSpring(delay, {damping: 15, stiffness: 130});
  const f = useCurrentFrame();
  if (f < delay) return null;
  return (
    <div style={{position: 'absolute', left: 175 + (i - 1) * 24, top: 640, transform: `translateY(${(1 - p) * 1100}px) rotate(${rot + (1 - p) * 14}deg)`}}>
      <Stamp style={{width: 708}}>
        <div style={{width: '100%', height: 760, overflow: 'hidden', borderRadius: 4}}>
          <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: origin, transformOrigin: origin, transform: `scale(${zoom + (f - delay) * 0.0008})`}} />
        </div>
      </Stamp>
      <Clip style={{left: 560, top: -50, transform: 'rotate(18deg)'}} />
      <span style={{...text, position: 'absolute', left: -20, bottom: 50, fontSize: 84, lineHeight: 1.15, color: '#7A0C12', background: '#FFC9D0', padding: '4px 26px 12px', whiteSpace: 'nowrap', opacity: i < 2 ? 1 - ramp(f, delay + 30, 5) : 1}}>{label}</span>
    </div>
  );
};

const Final = () => {
  const f = useCurrentFrame();
  const b = ramp(f, 46, 12);
  return (
    <AbsoluteFill>
      <Photo src="final.jpg" left={-190} width={1440} zoom={1.06 - f * 0.0004} />
      <Shade from={680} />
      <p style={{...text, position: 'absolute', left: 80, top: 1090, fontSize: 84, lineHeight: 1.06, opacity: ramp(f, 4, 10), transform: `translateY(${(1 - ramp(f, 4, 12)) * 40}px)`}}>
        а сегодня<br />можно просто{' '}
        <span style={{position: 'relative', display: 'inline-block'}}>лежать<Loop w={312} h={128} p={ramp(f, 20, 14)} /></span>
      </p>
      <p style={{...text, position: 'absolute', left: 80, top: 1330, fontSize: 106, whiteSpace: 'nowrap', opacity: b, transform: `translateY(${(1 - b) * 40}px)`}}>с новым годом :)</p>
      <p style={{...text, position: 'absolute', left: 84, top: 1465, fontSize: 40, letterSpacing: 0, opacity: b}}>@metlyakovaa</p>
      <Spark x={110} y={960} s={60} delay={10} />
      <Spark x={910} y={1000} s={44} delay={52} />
    </AbsoluteFill>
  );
};

const A = 75, B = 225, C = 105, D = 120;
const Film = () => (
  <AbsoluteFill style={{background: '#140406'}}>
    <Sequence durationInFrames={A}><Cover /></Sequence>
    <Sequence from={A} durationInFrames={B}><Plan /></Sequence>
    <Sequence from={A + B} durationInFrames={C}><Days /></Sequence>
    <Sequence from={A + B + C} durationInFrames={D}><Final /></Sequence>
    <Audio src={staticFile('sfx.wav')} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="January" component={Film} width={1080} height={1920} fps={30} durationInFrames={A + B + C + D} />);
