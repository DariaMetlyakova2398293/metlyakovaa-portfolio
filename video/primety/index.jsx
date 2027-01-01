import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, Easing, interpolate, registerRoot, spring, staticFile, useCurrentFrame} from 'remotion';
import timeline from './timeline.json';
import captions from './captions.json';

const PINK = '#FFE1E5', PILL = '#FFC9D0', DEEP = '#7A0C12', WINE = '#2E0306', RED = '#E0202B', BLUE = '#8E8BFF';
const FPS = 30;
const big = {fontFamily: 'Inter, sans-serif', fontWeight: 600, letterSpacing: '-0.065em', lineHeight: 0.86, color: PINK, whiteSpace: 'nowrap'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const ramp = (t, a, len, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, a + len], [0, 1], {...clamp, easing});
const pop = (t, a, damping = 13, stiffness = 210) => t < a ? 0 : spring({frame: (t - a) * FPS, fps: FPS, config: {damping, stiffness}});
const useT = () => useCurrentFrame() / FPS;
const fr = (d, f, ext) => staticFile(`${d}/${String(Math.min(f, timeline.n - 1)).padStart(4, '0')}.${ext}`);

/* camera: [from, zoom, originX%, originY%, rotation] – every line is a hard punch-in */
const CAM = [
  [0, 1.0, 45, 45], [1.66, 1.16, 46, 42], [3.0, 1.02, 45, 50], [5.8, 1.12, 46, 44], [6.66, 1.0, 46, 50], [7.3, 1.1, 46, 46], [7.74, 1.0, 46, 50], [9.2, 1.06, 46, 48],
  [11.2, 1.28, 46, 42], [12.0, 1.0, 46, 50], [15.2, 1.3, 46, 42], [16.4, 1.12, 62, 55], [17.6, 1.42, 74, 57], [18.53, 1.5, 46, 41, -2], [19.28, 1.0, 46, 50], [21.55, 1.18, 46, 43],
  [22.3, 1.0, 46, 50], [24.45, 1.2, 46, 43], [25.5, 1.02, 46, 50], [27.14, 1.3, 46, 42], [28.17, 1.0, 46, 50], [32.05, 1.2, 46, 43], [34.05, 1.0, 46, 50], [35.3, 1.14, 46, 44],
  [36.4, 1.0, 46, 50], [37.38, 1.26, 46, 42], [38.2, 1.62, 46, 40, 2], [38.44, 1.12, 46, 44], [39.75, 1.0, 46, 50], [43.14, 1.16, 46, 43], [44.02, 1.34, 46, 41], [44.82, 1.0, 46, 50],
  [46.86, 1.18, 46, 43], [47.9, 1.02, 46, 50], [48.66, 1.16, 46, 44], [50.1, 1.0, 46, 50], [51.54, 1.34, 74, 58], [52.5, 1.14, 46, 44], [53.9, 1.0, 46, 48], [55.1, 1.24, 46, 42],
  [56.98, 1.0, 46, 50], [58.74, 1.16, 46, 43], [59.58, 1.32, 46, 41], [61.2, 1.0, 46, 50], [62.66, 1.16, 46, 43], [64.45, 1.3, 46, 41], [65.1, 1.0, 46, 50], [67.55, 1.06, 46, 48],
  [68.75, 1.0, 46, 50], [70.15, 1.0, 46, 50], [74.24, 1.18, 46, 43], [75.1, 1.32, 46, 41], [76.9, 1.0, 46, 50], [79.96, 1.0, 46, 50], [81.72, 1.12, 46, 44], [82.5, 1.0, 46, 50],
];
const camera = (t) => {
  let i = 0; while (i + 1 < CAM.length && CAM[i + 1][0] <= t) i++;
  const [a, z, x, y, r = 0] = CAM[i];
  const kick = 0.05 * Math.exp(-(t - a) * 11);
  return {transformOrigin: `${x}% ${y}%`, transform: `scale(${z + kick + Math.min(0.05, (t - a) * 0.014)}) rotate(${r}deg)`};
};

/* ---------- drawn marks (from the carousel) ---------- */
const Loop = ({w, h, p, color = PINK, sw = 7}) => {
  const X = (x) => ((x * w) / 100).toFixed(1), Y = (y) => ((y * h) / 50).toFixed(1);
  const d = `M${X(10)} ${Y(30)} C${X(4)} ${Y(12)} ${X(38)} ${Y(3)} ${X(68)} ${Y(5)} C${X(94)} ${Y(7)} ${X(101)} ${Y(28)} ${X(84)} ${Y(40)} C${X(64)} ${Y(52)} ${X(20)} ${Y(50)} ${X(7)} ${Y(37)} C${X(-1)} ${Y(27)} ${X(18)} ${Y(9)} ${X(46)} ${Y(6)}`;
  return <svg width={w} height={h} style={{position: 'absolute', left: '50%', top: '54%', marginLeft: -w / 2, marginTop: -h / 2, overflow: 'visible', opacity: p > 0 ? 1 : 0}}><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" /></svg>;
};
const Wave = ({w, p, color = PINK, n = 7, style}) => {
  let d = 'M4 20'; for (let i = 0; i < n; i++) { const s = (w - 8) / n; d += ` q${s / 2} ${i % 2 ? 34 : -34} ${s} 0`; }
  return <svg width={w} height={40} style={{position: 'absolute', overflow: 'visible', opacity: p > 0 ? 1 : 0, ...style}}><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" /></svg>;
};
const Spark = ({x, y, s, a}) => {
  const t = useT();
  return <svg viewBox="0 0 40 40" style={{position: 'absolute', left: x, top: y, width: s, height: s, transform: `scale(${pop(t, a) * (1 + 0.12 * Math.sin(t * 4 + x))}) rotate(${Math.sin(t * 2 + y) * 16}deg)`}}><path d="M20 3 C21 15 25 19 37 20 C25 21 21 25 20 37 C19 25 15 21 3 20 C15 19 19 15 20 3 Z" fill="none" stroke={PINK} strokeWidth={2.4} strokeLinejoin="round" /></svg>;
};
const Pill = ({children, size = 64, style}) => <span style={{...big, fontWeight: 500, letterSpacing: '-0.045em', lineHeight: 1.1, display: 'inline-block', fontSize: size, color: DEEP, background: PILL, padding: `${size * 0.05}px ${size * 0.32}px ${size * 0.16}px`, ...style}}>{children}</span>;

/* ---------- big type standing behind Dasha ---------- */
const Row = ({y, size, a, children, color = PINK, style, from = 90}) => {
  const t = useT(), p = pop(t, a, 15, 190);
  return <div style={{position: 'absolute', left: 0, width: 1080, top: y, textAlign: 'center', opacity: t < a ? 0 : 1, transform: `translateY(${(1 - p) * from}px) scale(${0.86 + 0.14 * p})`}}><span style={{...big, fontSize: size, color, position: 'relative', display: 'inline-block', ...style}}>{children}</span></div>;
};
const Count = ({a, to, y, size, len = 0.55}) => { const t = useT(); return <Row a={a} y={y} size={size}>{Math.max(1, Math.round(to * ramp(t, a, len)))}</Row>; };
const More = () => {
  const t = useT();
  return [[170, 120], [275, 170], [415, 270]].map(([y, s], i) => <Row key={i} a={7.96 + i * 0.16} y={y} size={s} style={{opacity: 0.45 + i * 0.275}}>больше</Row>);
};
const Clock = ({a, hit}) => {
  const t = useT(), p = ramp(t, a, 0.9), q = ramp(t, a, hit - a, Easing.inOut(Easing.cubic)), ring = t > hit ? Math.exp(-(t - hit) * 4) * Math.sin((t - hit) * 40) * 5 : 0;
  const hand = (ang, len, w) => <line x1="0" y1="0" x2="0" y2={-len} stroke={PINK} strokeWidth={w} strokeLinecap="round" transform={`rotate(${ang})`} />;
  return <svg viewBox="-500 -500 1000 1000" style={{position: 'absolute', left: 0, top: 210, width: 1080, height: 1080, overflow: 'visible', transform: `rotate(${ring}deg) scale(${0.9 + 0.1 * p})`, opacity: p}}>
    <circle r="445" fill="none" stroke={PINK} strokeWidth="7" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - p} transform="rotate(-90)" />
    {[...Array(12)].map((_, i) => <line key={i} x1="0" y1="-415" x2="0" y2={i % 3 ? -385 : -355} stroke={PINK} strokeWidth={i % 3 ? 7 : 13} strokeLinecap="round" transform={`rotate(${i * 30}) scale(${ramp(t, a + 0.2 + i * 0.04, 0.2)})`} />)}
    {hand(-60 + 60 * q, 300, 20)}{hand(-720 + 720 * q, 375, 11)}
  </svg>;
};
const Burn = ({a}) => {
  const t = useT(), b = ramp(t, a + 0.75, 1.5, Easing.inOut(Easing.quad)) * 92, e = 100 - b;
  const m = b > 0 ? `linear-gradient(97deg, #000 ${e - 2}%, transparent ${e}%)` : undefined;
  return <Row a={a} y={345} size={258} style={{padding: '40px 20px', margin: '-40px -20px', backgroundImage: b > 0 ? `linear-gradient(97deg, ${PINK} ${e - 22}%, #FFB24D ${e - 9}%, #FF5A1F ${e - 3}%, #5A0A05 ${e}%)` : `linear-gradient(${PINK},${PINK})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', WebkitMaskImage: m, maskImage: m, filter: b > 0 && b < 90 ? 'drop-shadow(0 0 26px rgba(255,110,30,.75))' : undefined}}>записку</Row>;
};
const Letters = ({text, a, y, size, fn, color = PINK}) => {
  const t = useT();
  return <div style={{position: 'absolute', left: 0, width: 1080, top: y, textAlign: 'center', opacity: t < a ? 0 : 1}}>{[...text].map((c, i) => <span key={i} style={{...big, color, fontSize: size, display: 'inline-block', transform: fn(t - a, i)}}>{c}</span>)}</div>;
};
const mix = (t, i) => { const k = 1 - ramp(t, 0.05, 0.75, Easing.inOut(Easing.cubic)); return `translate(${Math.sin(i * 2.4 + t * 9) * 300 * k}px, ${Math.cos(i * 1.7 + t * 10) * 230 * k}px) rotate(${(i % 2 ? 1 : -1) * 260 * k}deg)`; };
const chew = (t, i) => `scaleY(${1 - 0.38 * Math.abs(Math.sin(t * 13 + i * 0.5)) * (1 - ramp(t, 0.55, 0.35))})`;
const drunk = (t, i) => { const k = ramp(t, 0.1, 0.35); return `translateY(${(i % 2 ? 26 : -14) * k}px) rotate(${[-9, 7, -4, 12, -11, 6, -7, 10, -13, 8][i % 10] * k}deg)`; };
const Strike = ({a, hit, y, size, children}) => { const t = useT(), p = ramp(t, hit, 0.28, Easing.inOut(Easing.quad)); return <Row a={a} y={y} size={size} style={{opacity: 1 - 0.35 * p}}>{children}<span style={{position: 'absolute', left: -24, right: -24, top: '58%', height: 16, borderRadius: 8, background: RED, transformOrigin: '0 50%', transform: `rotate(-2deg) scaleX(${p})`}} /></Row>; };

const BEHIND = [ // [from, to, wine tint, node]
  [0.38, 2.9, 0.62, <><Count a={0.38} to={26} y={205} size={690} len={0.5} /></>],
  [3.66, 5.8, 0.55, <Row a={3.66} y={335} size={208}>новый год</Row>],
  [5.8, 6.66, 0.62, <Row a={5.82} y={340} size={216}>традиции</Row>],
  [7.74, 9.2, 0.62, <More />],
  [9.2, 11.2, 0.55, <LoopRow a={9.22} y={340} size={270} w={960} h={330}>примет</LoopRow>],
  [12.0, 15.2, 0.68, <Clock a={12.0} hit={14.6} />],
  [20.1, 21.55, 0.62, <Count a={20.1} to={12} y={205} size={690} len={0.75} />],
  [22.95, 24.45, 0.74, <Burn a={22.95} />],
  [25.5, 26.35, 0.55, <Letters a={25.52} y={350} size={280} text="жевать" fn={chew} />],
  [26.38, 27.14, 0.62, <Letters a={26.4} y={390} size={200} text="перемешала" fn={mix} />],
  [34.05, 35.3, 0.3, <><Row a={34.3} y={130} size={268} color={RED}>красное</Row><Row a={34.42} y={345} size={268} color={RED}>красное</Row><Row a={34.54} y={560} size={268} color={RED}>красное</Row></>],
  [36.4, 37.38, 0.62, <><Row a={36.42} y={165} size={240}>деньги</Row><Row a={36.86} y={360} size={260}>удачу</Row></>],
  [39.75, 43.14, 0.66, null],
  [45.95, 46.86, 0.3, <><Row a={45.96} y={165} size={235} color={RED}>красном</Row><Row a={46.4} y={365} size={250} color={RED}>платье</Row></>],
  [47.9, 48.66, 0.6, <><Letters a={47.92} y={390} size={204} text="накосячила" fn={drunk} /></>],
  [50.55, 51.54, 0.62, <><Row a={50.6} y={165} size={250} color={BLUE}>синий</Row><Row a={51.12} y={370} size={235} color={BLUE}>голубой</Row></>],
  [57.1, 58.74, 0.55, <><Row a={57.14} y={180} size={230}>ничего</Row><Row a={57.5} y={385} size={200}>страшного</Row></>],
  [66.12, 67.2, 0.66, <Count a={66.14} to={27} y={205} size={690} len={0.4} />],
  [67.55, 68.75, 0.6, <LoopRow a={67.56} y={340} size={300} w={980} h={350}>удача</LoopRow>],
  [68.75, 70.15, 0.66, null],
  [70.62, 74.24, 0.64, <><Row a={70.66} y={150} size={190}>счастье</Row><Row a={71.86} y={300} size={200}>любовь</Row><Row a={72.86} y={455} size={210}>все блага</Row></>],
  [77.1, 79.96, 0.66, <><Strike a={77.14} hit={77.5} y={175} size={195}>винограда</Strike><Strike a={78.06} hit={78.4} y={355} size={230}>бумаги</Strike></>],
  [82.5, 99, 0.6, <LoopRow a={82.55} y={330} size={228} w={1010} h={310}>обнимаю</LoopRow>],
];
function LoopRow({a, y, size, w, h, children}) { const t = useT(); return <Row a={a} y={y} size={size}>{children}<Loop w={w} h={h} p={ramp(t, a + 0.18, 0.5, Easing.inOut(Easing.quad))} /></Row>; }

/* "обложиться": her own rituals surround her, later they fly away */
const RIT = [['12 виноградин', 300, 330, -5], ['записка', 790, 470, 7], ['красное бельё', 760, 250, 4], ['обращение', 235, 560, 6], ['бой курантов', 250, 1180, -6], ['платье', 900, 1130, 5]];
const Rituals = () => {
  const t = useT(), one = t < 50, a = one ? 39.8 : 68.78, step = one ? 0.33 : 0.05;
  if (!((t > 39.75 && t < 43.14) || (t > 68.75 && t < 70.15))) return null;
  const out = one ? 0 : ramp(t, 69.5, 0.5, Easing.in(Easing.quad));
  return RIT.slice(0, one ? 5 : 6).map(([s, x, y, r], i) => { const p = pop(t, a + i * step, 12, 220), dx = x - 500, dy = y - 760;
    return <div key={s} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translate(${dx * out * 3.2}px, ${dy * out * 3.2 + Math.sin(t * 3 + i) * 7}px) rotate(${r + out * 160 * (i % 2 ? 1 : -1)}deg) scale(${p})`}}><Pill size={62}>{s}</Pill></div>; });
};

/* ---------- framed scenes: the shot becomes a stamp on a colour field ---------- */
const Framed = ({f, a, bg, top, y = 660, rot = -2}) => {
  const t = useT(), p = pop(t, a, 16, 170);
  return <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
    {top}
    <div style={{position: 'absolute', left: 200, top: y, width: 680, height: 740, transform: `translateY(${(1 - p) * 120}px) scale(${1.25 - 0.25 * p}) rotate(${rot * p + Math.sin(t * 1.6) * 0.6}deg)`, padding: 14, boxSizing: 'border-box', background: 'radial-gradient(circle, #fff 10.6px, rgba(255,255,255,0) 11.4px) 0 0 / 24px 24px round', filter: 'drop-shadow(0 22px 50px rgba(20,0,0,.45))'}}>
      <div style={{width: '100%', height: '100%', background: '#fff', borderRadius: 6, padding: 16, boxSizing: 'border-box'}}><div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden'}}><Img src={fr('b', f, 'jpg')} style={{position: 'absolute', width: 800, left: -60, top: -300}} /></div></div>
    </div>
  </AbsoluteFill>;
};
const FRAMED = [
  [30.15, 32.05, (f) => <Framed f={f} a={30.15} bg={WINE} top={<><Row a={30.2} y={235} size={176}>новогоднее</Row><Row a={31.4} y={420} size={176}>обращение</Row></>} />],
  [61.2, 62.66, (f) => <Framed f={f} a={61.2} rot={2.5} bg="#4B45C9" top={<><Row a={61.72} y={215} size={225}>голубой</Row><Row a={62.12} y={420} size={225}>синий</Row></>} />],
];
const Finale = () => { const t = useT(); return <AbsoluteFill style={{background: WINE}}>
  <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + (t - 80) * 0.02})`}}>
    <Row a={80.0} y={560} size={200}>сбывайте</Row><Row a={80.5} y={750} size={170}>свои мечты</Row>
    <Row a={81.14} y={1000} size={330}>сами<Loop w={900} h={400} sw={9} p={ramp(t, 81.24, 0.38, Easing.inOut(Easing.quad))} /></Row>
  </div>
  <Spark x={130} y={420} s={80} a={80.2} /><Spark x={880} y={1400} s={96} a={80.7} /><Spark x={170} y={1440} s={56} a={81.0} />
</AbsoluteFill>; };

/* ---------- subtitles ---------- */
const Subs = ({low}) => {
  const t = useT();
  const i = captions.findLastIndex((c) => c[0].t - 0.05 <= t);
  if (i < 0) return null;
  const c = captions[i], chars = c.reduce((n, w) => n + w.w.length + 1, 0), size = low ? 76 : chars > 22 ? 78 : chars > 15 ? 90 : 104;
  return <div style={{position: 'absolute', left: 70, width: 940, top: low ? 1440 : 1370, minHeight: 130, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: `12px ${size * 0.23}px`}}>
    {c.map((w, k) => { const a = k ? w.t - 0.05 : c[0].t - 0.05, p = pop(t, a, 14, 260);
      const s = {transform: `translateY(${(1 - p) * 34}px) scale(${0.8 + 0.2 * p}) rotate(${w.hi ? (k % 2 ? 1.5 : -2) * p : 0}deg)`, opacity: t < a ? 0 : Math.min(1, p * 2)};
      return w.hi ? <Pill key={k} size={size} style={{...s, fontWeight: 600}}>{w.w}</Pill>
        : <span key={k} style={{...big, display: 'inline-block', lineHeight: 1.1, letterSpacing: '-0.045em', fontSize: size, color: '#fff', textShadow: '0 3px 10px rgba(20,4,6,.75), 0 0 44px rgba(20,4,6,.7)', ...s}}>{w.w}</span>; })}
  </div>;
};

const Film = () => {
  const f = useCurrentFrame(), t = f / FPS, cam = camera(t);
  const b = BEHIND.find(([x, y]) => t >= x && t < y), fm = FRAMED.find(([x, y]) => t >= x && t < y), fin = t >= 79.96 && t < 81.72;
  const grade = {filter: 'contrast(1.06) saturate(1.05) brightness(1.04)'}, img = {position: 'absolute', width: 1080, height: 1920};
  const cut = CAM.findLast(([a]) => a <= t)[0];
  return <AbsoluteFill style={{background: '#140406', overflow: 'hidden'}}>
    {fin ? <Finale /> : fm ? fm[2](f) : <>
      <AbsoluteFill style={cam}><Img src={fr('b', f, 'jpg')} style={{...img, ...grade}} />
        {b && <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(46,3,6,${Math.min(0.94, b[2] + 0.2)}), rgba(46,3,6,${b[2]}))`, opacity: ramp(t, b[0], 0.12)}} />}
      </AbsoluteFill>
      {b && <AbsoluteFill>{b[3]}</AbsoluteFill>}
      {b && <AbsoluteFill style={cam}><Img src={fr('f', f, 'webp')} style={{...img, ...grade}} /></AbsoluteFill>}
      <Rituals />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1100, bottom: 0, background: 'linear-gradient(180deg, rgba(20,4,6,0), rgba(20,4,6,.55) 45%, rgba(20,4,6,.72))'}} />
      {t > 82.4 && <><Spark x={120} y={250} s={80} a={82.5} /><Spark x={880} y={640} s={70} a={82.65} /></>}
      <AbsoluteFill style={{background: '#fff', opacity: 0.13 * Math.exp(-(t - cut) * 30)}} />
    </>}
    {!fin && <Subs low={!!fm} />}
    <Audio src={staticFile('voice.wav')} /><Audio src={staticFile('sfx.wav')} />
  </AbsoluteFill>;
};
registerRoot(() => <Composition id="Primety" component={Film} width={1080} height={1920} fps={FPS} durationInFrames={timeline.n} />);
