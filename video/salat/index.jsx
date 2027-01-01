// "С 2027-м" – talking-head Reel, same marker look as ../primety. Each drawing shows what the phrase means; the rest is plain.
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import timeline from './timeline.json';
import captions from './captions.json';
import {Burst, DARK, FPS, GREEN, HEART, INK, RED, Reel, Svg, Year, big, draw, hand, io, lerp, line, pop, qin, ramp, useT} from '../kit.jsx';

const PINK = '#E9A6A0', rnd = (i, k = 1) => { const v = Math.sin(i * 127.1 * k + k * 311.7) * 43758.5453; return v - Math.floor(v); };

// zoom level and focus point per cut; 1.0 wherever a drawing is anchored to the head
const CAM = [[0, 1, 50, 34], [1.5, 1, 50, 34], [3.75, 1, 50, 34], [4.9, 1.1, 52, 32], [6.2, 1, 50, 34], [9.5, 1, 50, 34], [13.63, 1.2, 50, 34], [15.4, 1, 50, 34], [17.97, 1, 50, 34], [20.8, 1, 50, 34], [30.9, 1.12, 50, 34], [31.6, 1, 50, 34], [37.1, 1.16, 50, 32], [39.1, 1, 50, 34], [41.8, 1.2, 50, 34], [43.35, 1.06, 50, 34], [44.33, 1, 50, 34], [46.43, 1.14, 50, 33], [49.6, 1, 50, 34], [52.95, 1.16, 50, 34], [54.4, 1, 50, 34]];

const Ears = () => {
  const t = useT(), p = pop(t, 0.3, 9, 190), w = Math.sin(t * 15) * 5, fold = 24 * ramp(t, 0.85, 0.2);
  return <Svg><g transform={`translate(540 640) scale(${p})`}>{[-1, 1].map((d) => <g key={d} transform={`rotate(${d * 13 + w})`}><path d="M-46 0 C-92 -190 -62 -420 0 -440 C62 -420 92 -190 46 0 Z" {...line} strokeWidth={12} fill="#EFE3D6" stroke={INK} /><path d="M-18 -60 C-46 -200 -32 -350 0 -366 C32 -350 46 -200 18 -60 Z" fill={PINK} transform={`rotate(${d > 0 ? fold / 8 : 0})`} /></g>)}</g></Svg>;
};
const Horns = () => {
  const t = useT(), p = pop(t, 4.22, 10, 200);
  return <Svg><g transform={`translate(490 590) scale(${p}) rotate(${Math.sin(t * 13) * 3})`}>{[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M28 0 C60 -130 110 -230 250 -270 C210 -190 190 -80 118 10 Z" fill="#D9B98C" stroke={INK} strokeWidth="11" strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${52 + i * 26} ${-52 - i * 50} q40 0 ${62 - i * 9} ${30 - i * 6}`} {...line} strokeWidth={7} stroke="#8A6238" />)}<path d="M120 40 C190 0 260 10 290 50 C240 90 170 90 120 70 Z" fill="#EFE3D6" stroke={INK} strokeWidth="10" /></g>)}</g></Svg>;
};
const STAR = 'M0 -62 L18 -21 L62 -18 L28 12 L39 56 L0 32 L-39 56 L-28 12 L-62 -18 L-18 -21 Z';
const Rating = () => {
  const t = useT(), at = [6.9, 7.3, 8.1, 8.5, 8.95];
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - ramp(t, 9.35, 0.12)}}>
    <div style={{...hand, position: 'absolute', left: 0, width: 1080, top: 120, textAlign: 'center', fontSize: 92, opacity: ramp(t, 6.25, 0.2)}}>2026-й</div>
    <Svg>{at.map((a, i) => <g key={i} transform={`translate(${220 + i * 160} 350)`}><path d={STAR} {...line} {...draw(ramp(t, 6.35 + i * 0.07, 0.25))} strokeWidth={8} /><g transform={`scale(${pop(t, a, 9, 240)}) rotate(${(1 - pop(t, a)) * -50})`}><path d={STAR} fill="#F4B83F" stroke={INK} strokeWidth="8" strokeLinejoin="round" /></g></g>)}</Svg></div>;
};
// a list of results unrolls, then gets crumpled and tossed
const Results = () => {
  const t = useT(), h = ramp(t, 9.95, 0.75, io), c = ramp(t, 12.45, 0.4, qin), fly = ramp(t, 13, 0.55, qin), rows = ['январь', 'февраль', 'март', 'апрель', 'май'];
  return <Svg><g transform={`translate(${lerp(540, 1000, fly)} ${300 - Math.sin(fly * 2.4) * 190 + fly * 620}) rotate(${c * 40 + fly * 420})`}>
    <g opacity={c < 0.75 ? 1 : 0} transform={`scale(${lerp(1, 0.34, c)} ${lerp(1, 0.42, c)})`}><clipPath id="roll"><rect x="-330" y="-240" width="660" height={h * 510} /></clipPath><g clipPath="url(#roll)"><rect x="-300" y="-220" width="600" height="480" fill="#F6EBDD" /><text x="0" y="-145" textAnchor="middle" style={{...hand, fontSize: 64}} fill={DARK}>итоги 2026</text>{rows.map((r, i) => <g key={r} transform={`translate(-250 ${-78 + i * 66})`}><text style={{...hand, fontSize: 42, fontWeight: 500}} fill={DARK}>{r}</text><path d={`M200 -12 q30 -22 60 0 t60 0 t60 0 t60 0 ${i % 2 ? 't50 0' : ''}`} {...line} stroke="#8a6a5c" strokeWidth={6} {...draw(ramp(t, 10.55 + i * 0.22, 0.3))} /></g>)}</g><rect x="-318" y={-240 + h * 490} width="636" height="26" rx="13" fill="#DCC9B5" /></g>
    <g opacity={c < 0.75 ? 0 : 1}><path d="M-88 -30 L-50 -84 L14 -74 L62 -88 L96 -22 L78 42 L30 84 L-34 72 L-86 52 Z" fill="#F6EBDD" stroke="#CDB8A3" strokeWidth="6" strokeLinejoin="round" /><path d="M-50 -84 L-20 -18 L62 -88 M-20 -18 L-86 52 M-20 -18 L38 16 L78 42 M38 16 L30 84" {...line} stroke="#BFA790" strokeWidth={6} /></g></g></Svg>;
};
// she is buried in olivier salad and climbs out
const VEG = Array.from({length: 168}, (_, i) => { const row = Math.floor(i / 21); return {x: -20 + (i % 21) * 56 + (row % 2) * 28 + (rnd(i) - 0.5) * 30, y: 900 + row * 58 + (rnd(i, 2) - 0.5) * 34, r: rnd(i, 3) * 90, k: Math.floor(rnd(i, 5) * 5)}; });
const Veg = ({k}) => k === 1 ? <circle r="31" fill={GREEN} stroke="#5E8A2C" strokeWidth="6" /> : <rect x="-34" y="-30" width="68" height="60" rx="12" fill={['#F3E3B4', '', '#E98A3C', '#E9A6A0', '#F8F0DC'][k]} stroke="rgba(60,30,10,.35)" strokeWidth="6" />;
const drop = (t) => ramp(t, 15.35, 0.35), leave = (t) => ramp(t, 17.5, 0.42, qin);
const Salad = ({front}) => {
  const t = useT(), d = (1 - drop(t)) * 1100 + leave(t) * 1100;
  return <Svg><g transform={`translate(0 ${d})`}>{VEG.filter((v) => front ? v.y > 1150 : v.y <= 1150).map((v, i) => <g key={i} transform={`translate(${v.x} ${v.y + Math.sin(t * 5 + i) * 5}) rotate(${v.r})`}><Veg k={v.k} /></g>)}
    {front && <><path d="M-60 1330 H1140 C1120 1700 960 2000 540 2000 C120 2000 -40 1700 -60 1330 Z" fill="#B3222A" /><path d="M-60 1330 H1140" {...line} strokeWidth={26} /><path d="M-10 1590 q50 -46 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" {...line} strokeWidth={14} /></>}</g>
    {!front && ['z', 'z', 'Z'].map((z, i) => { const p = ((t - 15.8 + i * 0.5) % 1.5) / 1.5; return <text key={i} x={720 + p * 150 + i * 14} y={560 - p * 360} opacity={t > 15.8 + i * 0.25 ? Math.sin(p * Math.PI) * (1 - leave(t)) : 0} style={{...hand, fontSize: 90 + p * 70}} fill={INK}>{z}</text>; })}</Svg>;
};
const Target = ({x, y, r}) => <g transform={`translate(${x} ${y})`}>{[1, 0.72, 0.44, 0.18].map((k, i) => <circle key={k} r={r * k} fill={i % 2 ? INK : RED} stroke={INK} strokeWidth="8" />)}</g>;
// aims -> "if you don't want to reach them" -> lie down pointing at the aim -> that alone is a podium
const Aims = () => {
  const t = useT(), inn = pop(t, 18.55, 12, 190), hit = ramp(t, 19.35, 0.22, qin), off = ramp(t, 22.0, 0.6, qin), mv = ramp(t, 22.9, 0.5, io);
  const walk = ramp(t, 23.4, 0.9, (v) => v), lie = ramp(t, 24.5, 0.3, qin), win = ramp(t, 29.1, 0.3), gone = ramp(t, 28.35, 0.3);
  const px = lerp(lerp(-90, 170, walk), 385, win), step = walk < 1 ? Math.sin(t * 20) * 26 : 8, rise = win * 150, arr = ramp(t, 25.05, 0.45);
  return <Svg><g opacity={1 - ramp(t, 30.7, 0.15)}>
    <g transform={`translate(${gone * 500} 0)`}><g transform={`scale(${inn})`} style={{transformOrigin: '800px 300px'}}><Target x={lerp(700, 870, mv)} y={300} r={lerp(190, 150, mv)} /></g></g>
    <g opacity={hit > 0 && off < 1 ? 1 : 0} transform={`translate(${lerp(-200, 700, hit)} ${300 + off * 900}) rotate(${off * 110})`}><path d="M-300 0 H-10 M-300 0 l-46 -34 M-300 0 l-46 34 M-262 0 l-46 -34 M-262 0 l-46 34" {...line} strokeWidth={13} /><path d="M10 0 l-52 -24 v48 Z" fill={INK} /></g>
    <Burst x={700} y={300} a={19.57} rot={-60} s={t < 20.1 ? 1 : 0} />
    {t > 23.3 && <><path d="M40 440 H640" {...line} strokeWidth={8} {...draw(ramp(t, 23.3, 0.35))} opacity={(1 - win) * (t > 23.3 ? 1 : 0)} />
      <g transform={`translate(${px} ${432 - rise}) rotate(${lie * 90}) scale(1.35)`}><g transform={`translate(${lie * -16} 0)`}><circle cx="0" cy="-212" r="36" {...line} strokeWidth={11} fill={RED} /><path d={`M0 -176 V-84 M0 -84 L${-step} 0 M0 -84 L${step} 0`} {...line} strokeWidth={12} /><path d={lie > 0.9 ? 'M0 -152 L-34 -196 M0 -152 L30 -110' : `M0 -152 L${step} -104 M0 -152 L${-step} -104`} {...line} strokeWidth={12} /></g></g>
      <path d="M540 392 Q610 330 692 314" {...line} strokeWidth={11} strokeDasharray="26 24" opacity={arr * (1 - gone)} /><path d="M655 288 L694 312 L660 340" {...line} strokeWidth={11} opacity={arr * (1 - gone)} />
      {win > 0 && <g transform={`translate(0 ${(1 - win) * 330})`}><path d="M390 306 H700 V640 H390 Z" fill={RED} stroke={INK} strokeWidth="11" strokeLinejoin="round" /><path d="M390 400 H200 V640 H390 M700 450 H890 V640 H700" {...line} strokeWidth={11} fill="rgba(229,38,46,.55)" /><text x="545" y="440" textAnchor="middle" style={{...hand, fontSize: 130, fontWeight: 800}} fill={INK}>1</text></g>}
      <Burst x={520} y={250} a={29.4} s={1.2} rot={0} /><Burst x={290} y={290} a={29.5} rot={-55} /><Burst x={800} y={290} a={29.5} rot={55} /></>}
  </g></Svg>;
};
// last year's wish pasted into the new year
const Copy = () => {
  const t = useT(), up = 1 - ramp(t, 34.95, 0.2), c = ramp(t, 32.75, 0.4, io), g = ramp(t, 33.75, 0.4, io);
  const Note = ({x, a, y, p, rot, tag, ta}) => <g transform={`translate(${x} 310) rotate(${rot}) scale(${pop(t, a, 13, 190) * up})`}><rect x="-195" y="-170" width="390" height="340" rx="8" fill="#F6EBDD" /><text x="-155" y="-85" style={{...hand, fontSize: 74}} fill={DARK}>{y}</text>{[0, 1, 2].map((i) => <path key={i} d={`M-150 ${-22 + i * 58} q28 -28 56 0 t56 0 t56 0 t56 0 ${i < 2 ? 't56 0' : ''}`} {...line} stroke={RED} strokeWidth={10} {...draw(Math.max(0, Math.min(1, p * 3 - i)))} />)}<g transform={`translate(110 168) scale(${pop(t, ta, 10, 240)})`}><rect x="-120" y="-42" width="240" height="84" rx="20" fill={DARK} stroke={INK} strokeWidth="6" /><text y="18" textAnchor="middle" style={{...hand, fontSize: 50}} fill={INK}>{tag}</text></g></g>;
  return <Svg><Note x={270} a={32.45} y="2026" p={c} rot={-4} tag="Ctrl C" ta={33.25} /><Note x={810} a={31.6} y="2027" p={g} rot={3} tag="Ctrl V" ta={33.7} /></Svg>;
};
const Counter = () => {
  const t = useT(), q = ramp(t, 35.15, 0.95, io), n = Math.round(q * 10000);
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - ramp(t, 36.95, 0.12)}}><div style={{...big, position: 'absolute', left: 0, width: 1080, top: 210, textAlign: 'center', fontSize: 300, fontVariantNumeric: 'tabular-nums', transform: `scale(${1 + 0.06 * Math.sin(Math.PI * ramp(t, 36.05, 0.25))})`}}>{n > 999 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, '0')}` : n}</div>
    <Svg>{[[130, 180, -50], [950, 180, 50]].map(([x, y, r]) => <Burst key={x} x={x} y={y} a={36.1} rot={r} />)}</Svg></div>;
};
const CROWD = [[190, 420], [880, 400], [360, 200], [720, 190], [540, 330], [90, 210], [990, 200], [70, 620], [1010, 620], [540, 110], [200, 70], [880, 70], [280, 590], [810, 590], [60, 830], [1020, 830]];
const Crowd = () => {
  const t = useT();
  return <Svg>{CROWD.map(([x, y], i) => { const a = i < 2 ? 39.25 + i * 0.15 : 40.5 + (i - 2) * 0.075, c = [RED, INK, GREEN, '#F4B83F', PINK][i % 5]; return <g key={i} opacity={1 - ramp(t, 41.6, 0.15)} transform={`translate(${x} ${y + Math.sin(t * 7 + i * 2) * 9}) scale(${pop(t, a, 10, 220) * (0.9 + rnd(i) * 0.3)})`}><circle r="76" fill={c} stroke={DARK} strokeWidth="7" /><circle cx="-25" cy="-14" r="8" fill={DARK} /><circle cx="25" cy="-14" r="8" fill={DARK} /><path d="M-32 18 Q0 54 32 18" {...line} stroke={DARK} strokeWidth={9} /></g>; })}</Svg>;
};
const Fireworks = () => {
  const t = useT();
  return <Svg>{[[250, 300, 45.05, 1, RED], [830, 250, 45.4, 1.15, '#F4B83F'], [540, 200, 45.75, 1, INK], [160, 560, 46.0, 0.7, GREEN], [930, 560, 46.1, 0.7, PINK]].map(([x, y, a, s, c], i) => { const up = ramp(t, a - 0.45, 0.45), p = ramp(t, a, 0.5), o = 1 - ramp(t, a + 0.55, 0.35); return <g key={i} opacity={t > a - 0.45 ? o : 0}>{p === 0 && <line x1={x} x2={x} y1={lerp(1100, y, up) + 90} y2={lerp(1100, y, up)} {...line} stroke={c} strokeWidth={12} />}<g transform={`translate(${x} ${y}) scale(${s})`}>{p > 0 && Array.from({length: 12}, (_, k) => <line key={k} transform={`rotate(${k * 30})`} x1="0" x2="0" y1={-30 - p * 90 * (k % 2 ? 0.7 : 1)} y2={-50 - p * 165 * (k % 2 ? 0.7 : 1)} {...line} stroke={c} strokeWidth={13} />)}</g></g>; })}</Svg>;
};
// kraft sheet "2027" drops in front, she bursts through it
const Paper = () => {
  const t = useT(), d = ramp(t, 48.45, 0.4), r = ramp(t, 49.55, 0.5, qin), R = r * 1750;
  const pts = Array.from({length: 26}, (_, i) => { const a = (i / 26) * Math.PI * 2, k = R * (i % 2 ? 0.74 : 1) * (0.9 + rnd(i) * 0.2); return `${540 + Math.cos(a) * k} ${760 + Math.sin(a) * k}`; });
  const hole = r > 0 ? `M${pts.join('L')}Z` : '';
  return <Svg><g transform={`translate(${r === 0 && t > 49.1 ? Math.sin(t * 60) * 9 : 0} ${(d - 1) * 1980})`}><path fillRule="evenodd" d={`M-20 -20 H1100 V1940 H-20 Z ${hole}`} fill="#8A6046" /><mask id="h"><rect width="1080" height="1920" fill="#fff" />{r > 0 && <path d={hole} fill="#000" />}</mask><text mask="url(#h)" x="540" y="900" textAnchor="middle" style={{...big, fontSize: 430}} fill={INK}>2027</text>{r > 0 && <path d={hole} {...line} strokeWidth={22} />}{r === 0 && t > 49.1 && <path d="M540 760 L500 900 L560 980 L500 1130 M540 760 L620 620 L590 540 L700 380 M540 760 L400 700 L330 740 L170 620 M540 760 L690 800 L750 760 L930 860" {...line} stroke={DARK} strokeWidth={13} style={{transformOrigin: '540px 760px', transform: `scale(${ramp(t, 49.1, 0.3)})`}} />}</g></Svg>;
};
const Kisses = () => { const t = useT(); return <Svg>{[-155, -20, 205, -80, 15, 170, -115].map((deg, i) => { const p = ramp(t, 51.5 + i * 0.13, 0.7, (v) => v), a = (deg * Math.PI) / 180, d = 60 + p * 1050; return <g key={i} opacity={p > 0 && p < 1 ? 1 : 0} transform={`translate(${550 + Math.cos(a) * d} ${840 + Math.sin(a) * d}) scale(${0.45 + p * 2.6}) rotate(${(i - 3) * 9})`}><path d={HEART} fill={RED} stroke={INK} strokeWidth="4" /></g>; })}</Svg>; };
const Hug = () => { const t = useT(); return <Svg><g opacity={1 - ramp(t, 52.8, 0.15)}><path d="M540 1330 C380 1160 60 960 60 620 C60 330 420 250 540 500 C660 250 1020 330 1020 620 C1020 960 700 1160 540 1330 Z" {...line} {...draw(ramp(t, 51.95, 0.55, io))} stroke={RED} strokeWidth={24} /></g></Svg>; };
// three festive bowls, each eaten clean right after it is named
const Bowls = () => {
  const t = useT();
  return <><Svg>{[[200, 54.5, 'оливье'], [540, 55.35, 'шуба'], [880, 56.3, 'салатики']].map(([x, a, n], k) => {
    const e = ramp(t, a + 0.5, 0.45, (v) => Math.ceil(v * 4) / 4), full = (1 - e);
    return <g key={n} transform={`translate(${x} 300) scale(${pop(t, a, 12, 220)})`}><clipPath id={`b${k}`}><rect x={-150 + e * 300} y="-170" width="300" height="220" /></clipPath><g clipPath={`url(#b${k})`} opacity={full > 0 ? 1 : 0}>
      {k === 1 ? [['#8E1F4D', -92], ['#F6EBDD', -62], ['#E98A3C', -36], ['#F3E3B4', -10]].map(([c, y]) => <path key={y} d={`M${-118 - y * 0.05} ${y + 34} V${y} Q0 ${y - 22} ${118 + y * 0.05} ${y} V${y + 34} Z`} fill={c} />) : Array.from({length: 17}, (_, i) => <g key={i} transform={`translate(${-105 + (i % 6) * 42 + (i > 11 ? 20 : 0)} ${-4 - Math.floor(i / 6) * 36}) rotate(${rnd(i, k + 2) * 90}) scale(.68)`}>{k ? <path d="M-40 10 Q-20 -40 20 -30 T44 20 Q0 40 -40 10 Z" fill={i % 3 ? GREEN : RED} stroke="rgba(40,30,10,.4)" strokeWidth="6" /> : <Veg k={i % 5} />}</g>)}</g>
      <path d="M-138 10 H138 C130 92 70 120 0 120 C-70 120 -130 92 -138 10 Z" fill="#F3ECE4" stroke={INK} strokeWidth="8" /><path d="M-116 50 H116" {...line} stroke={RED} strokeWidth={9} /></g>;
  })}{[200, 540, 880].map((x, k) => <Burst key={x} x={x} y={270} a={[55.0, 55.85, 56.8][k]} s={t > [55.5, 56.3, 57.3][k] ? 0 : 0.8} />)}</Svg></>;
};

const BEHIND = [[0.25, 1.5, <Ears />], [1.5, 3.75, <Year a={1.5} roll={2.5} out={3.75} />], [4.15, 4.9, <Horns />], [6.2, 9.5, <Rating />], [9.8, 13.63, <Results />], [15.3, 17.97, <Salad />], [18.5, 30.9, <Aims />], [31.55, 35.15, <Copy />], [35.15, 37.1, <Counter />], [39.1, 41.8, <Crowd />], [44.55, 46.43, <Fireworks />], [51.9, 52.95, <Hug />], [54.4, 58, <Bowls />]];
const FRONT = [[15.3, 17.97, <Salad front />], [48.4, 50.1, <Paper />], [51.5, 52.95, <Kisses />]];

registerRoot(() => <Composition id="Salat" component={() => <Reel timeline={timeline} captions={captions} cam={CAM} behind={BEHIND} front={FRONT} />} width={1080} height={1920} fps={FPS} durationInFrames={timeline.n} />);
