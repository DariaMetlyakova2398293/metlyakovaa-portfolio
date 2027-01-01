import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, Easing, interpolate, registerRoot, spring, staticFile, useCurrentFrame} from 'remotion';
import timeline from './timeline.json';
import captions from './captions.json';
import shanC from './fonts/shantell-sans-cyrillic-wght-normal.woff2';
import shanL from './fonts/shantell-sans-latin-wght-normal.woff2';

const PINK = '#FFF4EA', PILL = '#FFF4EA', DEEP = '#2B1411', WINE = '#3A0A0C', RED = '#E5262E';
const FPS = 30;
const big = {fontFamily: 'Inter, sans-serif', fontWeight: 600, letterSpacing: '-0.065em', lineHeight: 0.86, color: PINK, whiteSpace: 'nowrap'};
const hand = {fontFamily: 'Shantell, sans-serif', fontWeight: 650, letterSpacing: '-0.02em', lineHeight: 1.1, color: PINK, whiteSpace: 'nowrap'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const ramp = (t, a, len, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, a + len], [0, 1], {...clamp, easing});
const pop = (t, a, damping = 13, stiffness = 210) => t < a ? 0 : spring({frame: (t - a) * FPS, fps: FPS, config: {damping, stiffness}});
const useT = () => Math.floor((useCurrentFrame() / FPS) * 12 + 0.001) / 12;
const fr = (d, f, ext) => staticFile(`${d}/${String(Math.min(f, timeline.n - 1)).padStart(4, '0')}.${ext}`);

/* camera: [from, zoom, originX%, originY%, rotation] – hard punch-ins; stays wide while a graphic needs the room */
const CAM = [
  [0, 1.0, 45, 45], [1.66, 1.16, 46, 42], [3.0, 1.0, 45, 60], [5.8, 1.18, 46, 43], [6.66, 1.0, 46, 60],
  [11.2, 1.28, 46, 42], [12.0, 1.0, 46, 50], [15.2, 1.3, 46, 42], [16.4, 1.12, 62, 55], [17.6, 1.42, 74, 57], [18.53, 1.5, 46, 41, -2], [19.28, 1.0, 46, 50], [21.6, 1.18, 46, 43],
  [22.3, 1.0, 46, 50], [24.45, 1.2, 46, 43], [25.5, 1.0, 46, 50], [28.35, 1.22, 46, 43], [32.05, 1.2, 46, 43], [34.05, 1.06, 46, 50], [35.66, 1.0, 46, 50],
  [37.7, 1.26, 46, 42], [38.2, 1.62, 46, 40, 2], [38.44, 1.12, 46, 44], [39.75, 1.0, 46, 50], [43.14, 1.16, 46, 43], [44.02, 1.34, 46, 41], [44.82, 1.04, 46, 50],
  [45.9, 1.2, 46, 43], [46.86, 1.0, 46, 60], [52.4, 1.2, 46, 43], [53.9, 1.06, 46, 48], [55.1, 1.24, 46, 42],
  [56.98, 1.0, 46, 60], [58.74, 1.16, 52, 44], [59.58, 1.3, 46, 41], [60.6, 1.0, 50, 50], [61.76, 1.2, 46, 43], [63.26, 1.04, 46, 46], [64.45, 1.3, 46, 41], [65.66, 1.0, 46, 60],
  [75.02, 1.0, 46, 60], [81.72, 1.14, 46, 44], [82.46, 1.0, 46, 50],
];
const camera = (t) => {
  let i = 0; while (i + 1 < CAM.length && CAM[i + 1][0] <= t) i++;
  const [a, z, x, y] = CAM[i];
  return {transformOrigin: `${x}% ${y}%`, transform: `scale(${Math.min(z, 1.24) + Math.min(0.03, (t - a) * 0.008)})`};
};
/* ---------- drawn marks (from the carousel) ---------- */
const Loop = ({w, h, p, color = PINK, sw = 7}) => {
  const X = (x) => ((x * w) / 100).toFixed(1), Y = (y) => ((y * h) / 50).toFixed(1);
  const d = `M${X(10)} ${Y(30)} C${X(4)} ${Y(12)} ${X(38)} ${Y(3)} ${X(68)} ${Y(5)} C${X(94)} ${Y(7)} ${X(101)} ${Y(28)} ${X(84)} ${Y(40)} C${X(64)} ${Y(52)} ${X(20)} ${Y(50)} ${X(7)} ${Y(37)} C${X(-1)} ${Y(27)} ${X(18)} ${Y(9)} ${X(46)} ${Y(6)}`;
  return <svg width={w} height={h} style={{position: 'absolute', left: '50%', top: '54%', marginLeft: -w / 2, marginTop: -h / 2, overflow: 'visible', opacity: p > 0 ? 1 : 0}}><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" /></svg>;
};
const Burst = ({x, y, a, rot = 0}) => { const t = useT(), p = ramp(t, a, 0.2); return <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={p > 0 ? 1 : 0}>{[-38, 0, 38].map((d) => <line key={d} x1="0" x2="0" y1={-30 - 20 * p} y2={-40 - 75 * p} {...line} strokeWidth={13} transform={`rotate(${d})`} />)}</g>; };
/* marker line that is never quite still */
const Boil = ({children, k = 5}) => { const n = Math.floor(useCurrentFrame() / 4) % 3; return <AbsoluteFill style={{filter: `url(#boil${n})`}}><svg width="0" height="0" style={{position: 'absolute'}}>{[0, 1, 2].map((i) => <filter key={i} id={`boil${i}`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed={i * 7 + 2} /><feDisplacementMap in="SourceGraphic" scale={k * 1.6} xChannelSelector="R" yChannelSelector="G" /></filter>)}</svg>{children}</AbsoluteFill>; };

const Note = ({children, i, size = 60}) => <span style={{...hand, display: 'inline-block', fontSize: size, color: DEEP, background: '#FFF9F0', padding: '20px 30px 24px', filter: 'drop-shadow(0 10px 14px rgba(20,8,4,.45))', clipPath: ['polygon(0 4%,48% 0,100% 6%,98% 52%,100% 97%,40% 100%,2% 95%)', 'polygon(2% 0,60% 5%,99% 1%,100% 60%,97% 100%,50% 95%,0 99%)', 'polygon(1% 7%,35% 2%,100% 0,98% 94%,55% 99%,0 96%)'][i % 3]}}>{children}</span>;
/* ---------- big type standing behind Dasha ---------- */
const Row = ({y, size, a, children, color = PINK, style, from = 90}) => {
  const t = useT(), p = pop(t, a, 15, 190);
  return <div style={{position: 'absolute', left: 0, width: 1080, top: y, textAlign: 'center', opacity: t < a ? 0 : 1, transform: `translateY(${(1 - p) * from}px) scale(${0.86 + 0.14 * p})`}}><span style={{...big, fontSize: size, color, position: 'relative', display: 'inline-block', ...style}}>{children}</span></div>;
};
const Count = ({a, to, y, size, len = 0.55}) => { const t = useT(); return <Row a={a} y={y} size={size}>{Math.max(1, Math.round(to * ramp(t, a, len)))}</Row>; };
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
const svg = {position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible'};
const io = Easing.inOut(Easing.quad), lerp = (a, b, p) => a + (b - a) * p;
const line = {fill: 'none', stroke: PINK, strokeWidth: 9, strokeLinecap: 'round', strokeLinejoin: 'round'};
const HEART = 'M0 34 C-8 24 -46 6 -46 -20 C-46 -46 -12 -50 0 -24 C12 -50 46 -46 46 -20 C46 6 8 24 0 34 Z';
const Clover = ({s}) => <g transform={`scale(${s})`}><path d="M2 6 C6 40 18 60 30 74" {...line} stroke="#5E8C3A" strokeWidth={9} />{[45, 135, 225, 315].map((d) => <path key={d} d={HEART} transform={`rotate(${d}) translate(0 -34) scale(.72)`} fill="#7FB04F" stroke="#4E7A2E" strokeWidth="6" />)}</g>;

/* "новый год": the calendar leaf tears off */
const Calendar = ({a, out}) => {
  const t = useT(), p = pop(t, a, 15, 200) * (1 - ramp(t, out - 0.2, 0.2)), k = ramp(t, a + 0.5, 0.55, Easing.in(Easing.quad));
  const leaf = (d, m, style) => <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#FFF9F0', overflow: 'hidden', textAlign: 'center', ...style}}>
    <div style={{height: 74, background: RED}} /><div style={{...big, fontSize: 210, color: DEEP, marginTop: 22}}>{d}</div><div style={{...big, fontSize: 52, fontWeight: 500, letterSpacing: '-0.04em', color: DEEP, marginTop: 6}}>{m}</div></div>;
  return <div style={{position: 'absolute', left: 370, top: 150, width: 340, height: 370, transform: `scale(${p})`}}>
    {leaf('1', 'января')}{leaf('31', 'декабря', {transformOrigin: '10% 0%', transform: `translate(${k * 260}px, ${k * 900}px) rotate(${k * 75}deg)`, opacity: k > 0.98 ? 0 : 1, boxShadow: '0 20px 40px rgba(20,0,0,.35)'})}
    {[90, 250].map((x) => <div key={x} style={{position: 'absolute', left: x - 9, top: -26, width: 18, height: 64, borderRadius: 9, background: '#fff'}} />)}</div>;
};
/* "чем старше, тем больше примет": a growth curve */
const Chart = ({a, out}) => {
  const t = useT(), ax = ramp(t, a, 0.5), p = ramp(t, a + 0.3, 2.3, Easing.inOut(Easing.quad)), o = 1 - ramp(t, out - 0.25, 0.25);
  const at = (u) => [100 + 850 * u, 1010 - 790 * Math.pow(u, 2.7)];
  const pts = [...Array(81)].map((_, i) => at((i / 80) * p)), [ex, ey] = at(p), lab = {...hand, fontSize: 60, fill: PINK};
  return <svg viewBox="0 0 1080 1920" style={{...svg, opacity: o}}>
    <path d={`M100 1010 V${1010 - 850 * ax} M78 ${1036 - 850 * ax} L100 ${1010 - 850 * ax} L122 ${1036 - 850 * ax} M100 1010 H${100 + 890 * ax} M${964 * ax} 988 L${100 + 890 * ax} 1010 L${964 * ax} 1032`} {...line} strokeWidth={6} opacity={0.75} />
    <path d={`M${pts.map((q) => q.join(' ')).join('L')}L${ex} 1010L100 1010Z`} fill={RED} opacity={0.35} />
    <path d={`M${pts.map((q) => q.join(' ')).join('L')}`} {...line} strokeWidth={15} />
    {[0.72, 0.8, 0.87, 0.94].map((u) => { const [x, y] = at(u), k = p >= u ? 1 : 0; return <circle key={u} cx={x} cy={y} r={17 * k} fill={PINK} />; })}
    {[0, 1].map((i) => { const k = ((t * 1.3 + i * 0.5) % 1); return <circle key={i} cx={ex} cy={ey} r={24 + 70 * k} fill="none" stroke={PINK} strokeWidth={5} opacity={p > 0.97 ? 1 - k : 0} />; })}
    <circle cx={ex} cy={ey} r={26} fill={RED} stroke={PINK} strokeWidth={9} />
    <text x={135} y={215} style={lab} opacity={ramp(t, a + 0.4, 0.3)}>приметы</text><text x={100} y={1070} style={{...lab, fontSize: 48}} opacity={ramp(t, a + 0.2, 0.3)}>возраст</text>
  </svg>;
};
/* 12 grapes take the clock's hour marks and get eaten one by one */
const Grapes = ({a, eat, step}) => {
  const t = useT();
  return <svg viewBox="0 0 1080 1920" style={svg}>
    {[...Array(12)].map((_, i) => { const an = (i * Math.PI) / 6, x0 = 540 + 445 * Math.sin(an), y0 = 750 - 445 * Math.cos(an), k = ramp(t, eat + i * step, 0.24, Easing.in(Easing.quad)), s = pop(t, a + i * 0.045, 12, 230) * (1 - 0.75 * k);
      return k >= 1 ? null : <g key={i} transform={`translate(${lerp(x0, 500, k)} ${lerp(y0, 875, k)}) scale(${s}) rotate(${Math.sin(t * 3 + i) * 8})`}><path d="M0 -44 C2 -62 12 -70 22 -72" {...line} stroke="#8A6A3A" strokeWidth={8} /><ellipse rx="45" ry="51" fill="#A9C455" stroke="#5F7F2A" strokeWidth="7" /><path d="M-22 -8 C-22 -22 -14 -30 -5 -32" {...line} stroke="#E9F2B8" strokeWidth={8} /></g>; })}</svg>;
};
/* "перемешала, выпила": the glass fills, swirls, empties */
const Drink = ({a, drain, out}) => {
  const t = useT(), y = lerp(lerp(1920, 215, ramp(t, a, 0.4)), 2000, ramp(t, drain, out - drain - 0.05, Easing.inOut(Easing.quad))), amp = 26 + 30 * (t > drain ? 1 : 0.4);
  let d = ''; for (let x = -20; x <= 1100; x += 20) d += `${d ? 'L' : 'M'}${x} ${(y + Math.sin(x / 120 + t * 9) * amp * 0.6 + Math.sin(x / 67 - t * 7) * amp * 0.4).toFixed(1)}`;
  return <svg viewBox="0 0 1080 1920" style={svg}><path d={`${d}V1960H-20Z`} fill="#B3141C" opacity=".78" /><path d={d} {...line} strokeWidth={10} />
    {[...Array(16)].map((_, i) => { const by = 1900 - ((t * (260 + (i % 5) * 60) + i * 230) % 1900); return by > y + 40 && <circle key={i} cx={(i * 173) % 1080} cy={by} r={8 + (i % 4) * 6} fill="none" stroke={PINK} strokeWidth="5" opacity=".6" />; })}</svg>;
};
/* "привлекает деньги и удачу": coins, then luck, are pulled in */
const Magnet = () => {
  const t = useT();
  return <svg viewBox="0 0 1080 1920" style={svg}>{[...Array(26)].map((_, i) => { const coin = i < 15, a = coin ? 35.9 + i * 0.055 : 36.72 + (i - 15) * 0.06, k = ramp(t, a, 0.72, Easing.in(Easing.quad)), an = i * 2.4 - 0.6, r = lerp(980, 60, k);
    if (t < a || k >= 1) return null;
    return <g key={i} transform={`translate(${500 + Math.cos(an) * r} ${820 + Math.sin(an) * r * (Math.sin(an) > 0 ? 0.35 : 0.85)}) rotate(${(i % 2 ? 1 : -1) * k * 200}) scale(${1.15 - 0.45 * k})`}>{coin ? <><circle r="58" fill={PILL} stroke={DEEP} strokeWidth="6" /><text textAnchor="middle" y="27" style={{fontFamily: 'Inter', fontWeight: 600, fontSize: 76}} fill={DEEP}>₽</text></> : <Clover s={1.05} />}</g>; })}</svg>;
};
/* checklist of what worked, and the one thing that did not */
const Tick = ({p, s = 58, bad}) => <svg viewBox="0 0 60 60" width={s} height={s} style={{overflow: 'visible', flex: 'none'}}><rect x="3" y="3" width="54" height="54" rx="14" fill={bad ? RED : 'none'} fillOpacity={bad ? p : 0} stroke={PINK} strokeWidth="5" />
  <path d={bad ? 'M17 17 L43 43 M43 17 L17 43' : 'M13 31 L26 45 L54 6'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={bad ? '#fff' : PINK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity={p > 0 ? 1 : 0} /></svg>;
const LIST = [['виноград', 46.95], ['записка', 47.1], ['обращение', 47.25], ['бельё', 47.4], ['платье', 47.55], ['маникюр', 48.0]];
const Checklist = () => { const t = useT(), o = 1 - ramp(t, 52.15, 0.2); return LIST.map(([s, a], i) => { const last = i === 5, p = pop(t, a, 15, 220), hit = last ? 51.56 : a + 0.14, j = last && t > hit ? Math.exp(-(t - hit) * 6) * Math.sin((t - hit) * 50) * 14 : 0;
  return <div key={s} style={{position: 'absolute', left: (i > 2 ? 610 : 110) + j, top: 165 + (i % 3) * 112, display: 'flex', alignItems: 'center', gap: 24, opacity: Math.min(o, t < a ? 0 : 1), transform: `translateY(${(1 - p) * 40}px) scale(${last ? 1 + 0.12 * ramp(t, hit, 0.15) : 1})`, transformOrigin: '0 50%'}}><Tick p={ramp(t, hit, 0.22)} bad={last} /><span style={{...hand, fontSize: 74}}>{s}</span></div>; }); };
/* "ничего страшного": the cross drops off and becomes a tick */
const Forgive = () => { const t = useT(), p = pop(t, 57.05, 15, 200) * (1 - ramp(t, 58.55, 0.18)), k = ramp(t, 57.62, 0.5, Easing.in(Easing.quad));
  return <div style={{position: 'absolute', left: 0, width: 1080, top: 290, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 38, transform: `scale(${p})`}}>
    <div style={{position: 'relative', width: 130, height: 130}}><Tick s={130} p={ramp(t, 58.0, 0.25)} /><div style={{position: 'absolute', inset: 0, transformOrigin: '90% 90%', transform: `translate(${-k * 160}px, ${k * 900}px) rotate(${-k * 150}deg)`}}><Tick s={130} p={1} bad /></div></div>
    <span style={{...hand, fontSize: 165}}>маникюр</span></div>; };
/* "никак не прикопаться": inspecting the nails */
const Lens = ({f}) => { const t = useT(), p = pop(t, 60.72, 16, 200) * (1 - ramp(t, 61.66, 0.14)), z = 2.1, r = 205;
  const sx = 668, sy = interpolate(t, [60.7, 60.95, 61.2], [1060, 980, 905], clamp), cx = 800, cy = sy - 20;
  return <div style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, transform: `scale(${p})`}}>
    <div style={{position: 'absolute', left: 2 * r - 50, top: 2 * r - 74, width: 190, height: 38, borderRadius: 19, background: PINK, transformOrigin: '0 50%', transform: 'rotate(45deg)'}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', border: `16px solid ${PINK}`, boxSizing: 'border-box', background: WINE, boxShadow: '0 20px 50px rgba(0,0,30,.45)'}}><Img src={fr('a', f, 'jpg')} style={{position: 'absolute', width: 1080 * z, height: 1920 * z, maxWidth: 'none', left: r - 16 - sx * z, top: r - 16 - sy * z}} /></div></div>; };
/* 2026 rolls over to 2027 */
const Year = ({a, roll, out}) => { const t = useT(), q = ramp(t, roll, 0.55, Easing.inOut(Easing.cubic)), h = 420, d = {...big, fontSize: 440, lineHeight: `${h}px`, height: h, display: 'block'};
  return <div style={{position: 'absolute', left: 0, width: 1080, top: 150, display: 'flex', justifyContent: 'center', opacity: ramp(t, a, 0.15) * (1 - ramp(t, out - 0.15, 0.15)), transform: `translateY(${(1 - pop(t, a, 16, 180)) * 70}px)`}}>
    {['2', '0', '2'].map((c, i) => <span key={i} style={d}>{c}</span>)}<div style={{height: h, overflow: 'hidden'}}><div style={{transform: `translateY(${-h * q}px)`}}><span style={d}>6</span><span style={d}>7</span></div></div></div>; };
/* luck meter: stays full whether or not the rituals are there */
const Luck = ({a, fill, len, out, pulses = []}) => { const t = useT(), p = ramp(t, fill, len, io), k = pulses.reduce((n, h) => n + (t > h ? Math.exp(-(t - h) * 6) : 0), 0);
  return <div style={{position: 'absolute', left: 110, top: 160, width: 860, opacity: ramp(t, a, 0.18) * (1 - ramp(t, out - 0.18, 0.18)), transform: `scale(${1 + 0.05 * k})`}}>
    <div style={{display: 'flex', justifyContent: 'space-between', ...hand, fontSize: 104}}><span>удача</span><span style={{fontVariantNumeric: 'tabular-nums'}}>{Math.round(100 * p)}%</span></div>
    <div style={{marginTop: 18, height: 84, borderRadius: 42, border: `7px solid ${PINK}`, padding: 9, boxSizing: 'border-box'}}><div style={{width: `${Math.max(7, p * 100)}%`, height: '100%', borderRadius: 30, background: RED}} /></div></div>; };
const Toggle = ({a, off, x, children}) => { const t = useT(), k = ramp(t, off, 0.2, io); return <div style={{position: 'absolute', left: x, top: 420, display: 'flex', gap: 22, alignItems: 'center', opacity: ramp(t, a, 0.15) * (1 - ramp(t, 79.7, 0.18)), transform: `translateY(${(1 - pop(t, a, 15, 220)) * 40}px)`}}>
  <div style={{width: 124, height: 70, borderRadius: 35, boxSizing: 'border-box', border: `6px solid ${PINK}`, background: `rgba(224,32,43,${1 - k})`, position: 'relative'}}><div style={{position: 'absolute', top: 6, left: lerp(60, 6, k), width: 46, height: 46, borderRadius: 23, background: PINK}} /></div>
  <span style={{...hand, fontSize: 74, opacity: 1 - 0.45 * k}}>{children}</span></div>; };
/* happiness = rays, love = heart, "все блага" = everything around it, "приходят вам" = flies to the viewer */
const Glow = () => { const t = useT(), h = ramp(t, 71.9, 0.6, io), beat = 1 + 0.045 * Math.pow(Math.max(0, Math.sin((t - 72.4) * 7.5)), 3), fly = ramp(t, 74.26, 0.7, Easing.in(Easing.quad));
  return <svg viewBox="0 0 1080 1920" style={svg}><g transform="translate(500 800)">
    {[...Array(28)].map((_, i) => { const p = pop(t, 70.7 + (i % 7) * 0.02, 12, 160), r0 = 400, l = (i % 2 ? 90 : 170) * p * (0.85 + 0.15 * Math.sin(t * 9 + i)) * (1 - h); return l > 3 && <line key={i} x1="0" x2="0" y1={-r0} y2={-r0 - l} {...line} strokeWidth={13} transform={`rotate(${i * (360 / 28) + t * 6})`} />; })}
    <g transform={`translate(0 60) scale(${9.6 * beat * (1 + fly * 1.6)})`} opacity={1 - fly}><path d={HEART} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - h} fill={RED} fillOpacity={0.35 * ramp(t, 72.35, 0.3)} stroke={RED} strokeWidth={1.9} strokeLinejoin="round" opacity={h > 0 ? 1 : 0} /></g></g></svg>; };
const Goods = () => { const t = useT(), fly = ramp(t, 74.26, 0.75, Easing.in(Easing.cubic));
  return <svg viewBox="0 0 1080 1920" style={svg}>{[[130, 250, 1.3], [330, 170, 0.8], [760, 180, 1], [950, 300, 1.4], [90, 560, 0.9], [985, 620, 1], [110, 900, 1.2], [975, 960, 1.1], [130, 1190, 0.9], [940, 1240, 0.8]].map(([x, y, s], i) => { const p = pop(t, 72.9 + i * 0.07, 11, 200), k = 1 + fly * 6;
    return <g key={i} opacity={1 - ramp(t, 74.8, 0.2)} transform={`translate(${500 + (x - 500) * (1 + fly * 1.5)} ${800 + (y - 800) * (1 + fly * 1.5) + Math.sin(t * 3 + i) * 10}) scale(${s * p * k}) rotate(${Math.sin(t * 2 + i) * 14})`}>{i % 2 ? <path d={HEART} fill={RED} stroke={PINK} strokeWidth="5" /> : <Clover s={0.8} />}</g>; })}</svg>; };
/* "сбывайте свои мечты сами": tick the box yourself */
const Dreams = () => { const t = useT(), o = 1 - ramp(t, 81.55, 0.15), p = pop(t, 80.06, 14, 190), w = pop(t, 80.78, 14, 200), h = ramp(t, 81.2, 0.26, io);
  return <div style={{position: 'absolute', left: 0, width: 1080, top: 265, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 46, opacity: o}}><div style={{transform: `scale(${p * (1 + 0.1 * Math.sin(Math.PI * h))})`}}><Tick s={215} p={h} /></div><span style={{...hand, fontSize: 228, opacity: t < 80.78 ? 0 : 1, transform: `translateY(${(1 - w) * 60}px)`}}>мечты</span></div>; };
/* "обнимаю": a line wraps around her, behind then in front */
const Hug = ({front}) => { const t = useT(), p = ramp(t, 82.5, 0.5, io), q = pop(t, 82.95, 9, 200), rx = 480 - 65 * q;
  return <svg viewBox="0 0 1080 1920" style={svg}>{[0, 46, 92].map((d, i) => { const r = rx - i * 14, k = Math.max(0, Math.min(1, p * 1.3 - i * 0.12)); return <path key={i} d={front ? `M${500 - r} ${1060 + d} A${r} 150 0 0 0 ${500 + r} ${1060 + d}` : `M${500 - r} ${1060 + d} A${r} 150 0 0 1 ${500 + r} ${1060 + d}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} {...line} stroke={i === 1 ? RED : PINK} strokeWidth={17} opacity={k > 0 ? 1 : 0} />; })}</svg>; };

const BEHIND = [ // [from, to, graphic behind her]
  [0, 2.9, <Count a={0.1} to={26} y={205} size={690} len={0.75} />],
  [3.5, 5.85, <Calendar a={3.55} out={5.85} />],
  [6.55, 11.2, <Chart a={6.6} out={11.2} />],
  [12.0, 15.2, <Clock a={12.0} hit={14.6} />],
  [22.95, 24.45, <Burn a={22.95} />],
  [25.5, 26.05, <Letters a={25.52} y={350} size={280} text="жевать" fn={chew} />],
  [26.05, 28.35, <><Drink a={26.05} drain={27.16} out={28.35} /><Gone at={27.16}><Letters a={26.4} y={390} size={200} text="перемешала" fn={mix} /></Gone></>],
  [35.66, 37.75, <Magnet />],
  [46.86, 52.4, <Checklist />],
  [56.98, 58.74, <Forgive />],
  [65.66, 67.2, <Year a={65.7} roll={66.2} out={67.2} />],
  [67.2, 70.3, <Luck a={67.25} fill={67.6} len={0.9} out={70.3} pulses={[68.5, 69.9]} />],
  [70.6, 75.02, <Glow />],
  [75.02, 79.96, <><Luck a={75.15} fill={70} len={1} out={79.9} pulses={[77.65, 78.5]} /><Toggle a={76.94} off={77.5} x={110}>виноград</Toggle><Toggle a={77.1} off={78.34} x={600}>бумага</Toggle></>],
  [79.96, 81.72, <Dreams />],
  [82.46, 99, <Hug />],
];
const FRONT = [[19.28, 21.62, () => <Grapes a={19.3} eat={20.24} step={0.1} />], [60.7, 61.76, (f) => <Lens f={f} />], [72.8, 75.02, () => <Goods />], [81.15, 81.72, () => <svg viewBox="0 0 1080 1920" style={svg}><Burst x={110} y={270} a={81.34} rot={-40} /><Burst x={975} y={270} a={81.34} rot={40} /></svg>], [82.46, 99, () => <Hug front />]];
function Gone({at, children}) { const t = useT(), k = ramp(t, at, 0.35, Easing.in(Easing.quad)); return <div style={{position: 'absolute', inset: 0, opacity: 1 - k, transform: `translateY(${k * 260}px)`}}>{children}</div>; }

/* "обложиться": her own rituals surround her, later they fly away */
const RIT = [['12 виноградин', 300, 330, -5], ['записка', 790, 470, 7], ['красное бельё', 760, 250, 4], ['обращение', 235, 560, 6], ['бой курантов', 250, 1180, -6], ['платье', 900, 1130, 5]];
const RIT2 = [['12 виноградин', 235, 560, -5], ['записка', 905, 540, 7], ['красное бельё', 860, 1190, 4], ['обращение', 170, 800, 6], ['бой курантов', 235, 1210, -6], ['платье', 940, 820, 5]];
const Rituals = () => {
  const t = useT(), one = t < 50, a = one ? 39.8 : 68.78, step = one ? 0.33 : 0.05;
  if (!((t > 39.75 && t < 43.14) || (t > 68.75 && t < 70.15))) return null;
  const out = one ? 0 : ramp(t, 69.5, 0.5, Easing.in(Easing.quad));
  return (one ? RIT.slice(0, 5) : RIT2).map(([s, x, y, r], i) => { const p = pop(t, a + i * step, 12, 220), dx = x - 500, dy = y - 760;
    return <div key={s} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translate(${dx * out * 3.2}px, ${dy * out * 3.2 + Math.sin(t * 3 + i) * 7}px) rotate(${r + out * 160 * (i % 2 ? 1 : -1)}deg) scale(${p})`}}><Note i={i}>{s}</Note></div>; });
};

/* "новогоднее обращение": she is on TV */
const TV = ({f}) => { const t = useT(), p = pop(t, 30.15, 17, 150), b = (x, y, w, h, st) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...st}} />;
  return <AbsoluteFill style={{background: WINE, overflow: 'hidden'}}>
    <svg viewBox="0 0 1080 1920" style={svg}>{[0, 1, 2, 3].map((i) => { const k = (t * 0.9 + i / 4) % 1; return <circle key={i} cx="540" cy="430" r={60 + 760 * k} fill="none" stroke={RED} strokeWidth="9" opacity={(1 - k) * 0.8} />; })}</svg>
    <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 46%', transform: `scale(${1.4 - 0.4 * p}) rotate(${Math.sin(t * 2) * 0.8}deg)`}}>
      <svg viewBox="0 0 1080 1920" style={svg}><path d="M540 560 L400 300 M540 560 L690 270 M300 1330 L260 1400 M780 1330 L820 1400" {...line} strokeWidth={16} /><circle cx="400" cy="300" r="22" fill={RED} /><circle cx="690" cy="270" r="22" fill={RED} /></svg>
      <Boil>{b(120, 540, 840, 800, {borderRadius: 90, border: `14px solid ${PINK}`, background: '#5A1414', boxSizing: 'border-box'})}</Boil>
      <div style={{position: 'absolute', left: 156, top: 576, width: 768, height: 640, borderRadius: 64, overflow: 'hidden', background: '#000'}}><Img src={fr('a', f, 'jpg')} style={{position: 'absolute', width: 900, left: -22, top: -400}} />
        <AbsoluteFill style={{background: 'repeating-linear-gradient(180deg, rgba(0,0,0,.14) 0 3px, transparent 3px 8px)'}} /><AbsoluteFill style={{boxShadow: 'inset 0 0 120px rgba(20,0,0,.6)'}} /></div>
      {b(200, 1256, 380, 18, {borderRadius: 9, background: PINK})}{b(200, 1288, 380, 18, {borderRadius: 9, background: PINK})}{b(740, 1244, 66, 66, {borderRadius: 33, background: PINK})}{b(836, 1244, 66, 66, {borderRadius: 33, background: PINK})}
    </div></AbsoluteFill>; };

/* ---------- subtitles ---------- */
const Subs = ({low}) => {
  const t = useCurrentFrame() / FPS, i = captions.findLastIndex((c) => c[0].t - 0.05 <= t);
  if (i < 0) return null;
  return <div style={{position: 'absolute', left: 90, width: 900, top: low ? 1440 : 1400, textAlign: 'center', fontFamily: 'Inter', fontWeight: 600, fontSize: 76, lineHeight: 1.12, letterSpacing: '-0.035em', color: '#fff', textShadow: '0 2px 6px rgba(20,8,4,.55), 0 0 30px rgba(20,8,4,.45)'}}>
    {captions[i].map((w, k) => <React.Fragment key={k}>{k ? ' ' : ''}<span style={{opacity: t >= w.t - 0.05 ? 1 : 0}}>{w.w}</span></React.Fragment>)}
  </div>;
};

const Film = () => {
  const f = useCurrentFrame(), t = f / FPS, cam = camera(t), on = ([x, y]) => t >= x && t < y;
  const b = BEHIND.find(on), fg = FRONT.find(on), tv = t >= 30.15 && t < 32.05;
  const img = {position: 'absolute', width: 1080, height: 1920};
  return <AbsoluteFill style={{background: '#140406', overflow: 'hidden'}}>
    <style>{`@font-face{font-family:Shantell;src:url(${shanC}) format('woff2');font-weight:300 800;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}@font-face{font-family:Shantell;src:url(${shanL}) format('woff2');font-weight:300 800;unicode-range:U+0000-00FF,U+2000-206F}`}</style>
    {tv ? <TV f={f} /> : <>
      <AbsoluteFill style={cam}><Img src={fr('a', f, 'jpg')} style={img} /><AbsoluteFill style={{background: 'rgba(28,12,8,.34)'}} /></AbsoluteFill>
      {b && <Boil>{b[2]}</Boil>}
      <AbsoluteFill style={cam}><Img src={fr('g', f, 'webp')} style={img} /></AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1100, bottom: 0, background: 'linear-gradient(180deg, rgba(20,4,6,0), rgba(20,8,4,.3) 45%, rgba(20,8,4,.42))'}} />
      {fg && (t > 60 && t < 62 ? fg[2](f) : <Boil>{fg[2](f)}</Boil>)}
      <Rituals />
    </>}
    <Subs low={tv} />
    <Audio src={staticFile('voice.wav')} /><Audio src={staticFile('sfx.wav')} />
  </AbsoluteFill>;
};
registerRoot(() => <Composition id="Primety" component={Film} width={1080} height={1920} fps={FPS} durationInFrames={timeline.n} />);
