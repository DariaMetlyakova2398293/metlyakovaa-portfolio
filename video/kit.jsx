// Shared pieces for the marker-style Reels: camera, matte layers, quiet subtitles, hand-drawn helpers.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import shanC from './primety/fonts/shantell-sans-cyrillic-wght-normal.woff2';
import shanL from './primety/fonts/shantell-sans-latin-wght-normal.woff2';

export const INK = '#FFF4EA', DARK = '#2B1411', RED = '#E5262E', GREEN = '#8DB84F', FPS = 30;
export const big = {fontFamily: 'Inter, sans-serif', fontWeight: 600, letterSpacing: '-0.065em', lineHeight: 0.86, color: INK, whiteSpace: 'nowrap'};
export const hand = {fontFamily: 'Shantell, sans-serif', fontWeight: 650, letterSpacing: '-0.02em', lineHeight: 1.1, color: INK, whiteSpace: 'nowrap'};
export const svg = {position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible'};
export const line = {fill: 'none', stroke: INK, strokeWidth: 9, strokeLinecap: 'round', strokeLinejoin: 'round'};
export const HEART = 'M0 34 C-8 24 -46 6 -46 -20 C-46 -46 -12 -50 0 -24 C12 -50 46 -46 46 -20 C46 6 8 24 0 34 Z';
export const io = Easing.inOut(Easing.quad), qin = Easing.in(Easing.quad);
export const lerp = (a, b, p) => a + (b - a) * p;
export const ramp = (t, a, len, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, a + len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const pop = (t, a, damping = 13, stiffness = 210) => (t < a ? 0 : spring({frame: (t - a) * FPS, fps: FPS, config: {damping, stiffness}}));
// drawn things move on twelves, like hand animation; camera and subtitles stay smooth
export const useT = () => Math.floor((useCurrentFrame() / FPS) * 12 + 0.001) / 12;
export const draw = (p) => ({pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: 1 - p, opacity: p > 0 ? 1 : 0});
export const Svg = ({children, style}) => <svg viewBox="0 0 1080 1920" style={{...svg, ...style}}>{children}</svg>;

export const Boil = ({children, k = 5}) => {
  const n = Math.floor(useCurrentFrame() / 4) % 3;
  return <AbsoluteFill style={{filter: `url(#boil${n})`}}><svg width="0" height="0" style={{position: 'absolute'}}>{[0, 1, 2].map((i) => <filter key={i} id={`boil${i}`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed={i * 7 + 2} /><feDisplacementMap in="SourceGraphic" scale={k * 1.6} xChannelSelector="R" yChannelSelector="G" /></filter>)}</svg>{children}</AbsoluteFill>;
};
export const Burst = ({x, y, a, rot = 0, s = 1}) => { const t = useT(), p = ramp(t, a, 0.2); return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={p > 0 ? 1 : 0}>{[-38, 0, 38].map((d) => <line key={d} x1="0" x2="0" y1={-30 - 20 * p} y2={-40 - 75 * p} {...line} strokeWidth={13} transform={`rotate(${d})`} />)}</g>; };
export const Tick = ({p, s = 58}) => <svg viewBox="0 0 60 60" width={s} height={s} style={{overflow: 'visible', flex: 'none'}}><rect x="3" y="3" width="54" height="54" rx="14" fill="none" stroke={INK} strokeWidth="5" /><path d="M13 31 L26 45 L54 6" {...draw(p)} fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
export const Year = ({a, roll, out}) => {
  const t = useT(), q = ramp(t, roll, 0.55, Easing.inOut(Easing.cubic)), h = 420, d = {...big, fontSize: 440, lineHeight: `${h}px`, height: h, display: 'block'};
  return <div style={{position: 'absolute', left: 0, width: 1080, top: 130, display: 'flex', justifyContent: 'center', opacity: ramp(t, a, 0.15) * (1 - ramp(t, out - 0.15, 0.15)), transform: `translateY(${(1 - pop(t, a, 16, 180)) * 70}px)`}}>
    {['2', '0', '2'].map((c, i) => <span key={i} style={d}>{c}</span>)}<div style={{height: h, overflow: 'hidden'}}><div style={{transform: `translateY(${-h * q}px)`}}><span style={d}>6</span><span style={d}>7</span></div></div></div>;
};

export const Reel = ({timeline, captions, cam, behind, front}) => {
  const f = useCurrentFrame(), t = f / FPS, on = ([x, y]) => t >= x && t < y;
  const src = (d, e) => staticFile(`${d}/${String(Math.min(f, timeline.n - 1)).padStart(4, '0')}.${e}`);
  const [a, z, x, y] = cam.findLast((c) => c[0] <= t), move = {transformOrigin: `${x}% ${y}%`, transform: `scale(${z + Math.min(0.03, (t - a) * 0.008)})`};
  const img = {position: 'absolute', width: 1080, height: 1920}, cap = captions.findLast((c) => c[0].t - 0.05 <= t);
  return <AbsoluteFill style={{background: '#140406', overflow: 'hidden'}}>
    <style>{`@font-face{font-family:Shantell;src:url(${shanC}) format('woff2');font-weight:300 800;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}@font-face{font-family:Shantell;src:url(${shanL}) format('woff2');font-weight:300 800;unicode-range:U+0000-00FF,U+2000-206F}`}</style>
    <AbsoluteFill style={move}><Img src={src('a', 'jpg')} style={img} /><AbsoluteFill style={{background: 'rgba(28,12,8,.34)'}} /></AbsoluteFill>
    {behind.filter(on).map((b) => <Boil key={b[0]}>{b[2]}</Boil>)}
    <AbsoluteFill style={move}><Img src={src('g', 'webp')} style={img} /></AbsoluteFill>
    {front.filter(on).map((b) => <Boil key={b[0]}>{b[2]}</Boil>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1100, bottom: 0, background: 'linear-gradient(180deg, rgba(20,8,4,0), rgba(20,8,4,.3) 45%, rgba(20,8,4,.42))'}} />
    {cap && <div style={{position: 'absolute', left: 90, width: 900, top: 1400, textAlign: 'center', fontFamily: 'Inter', fontWeight: 600, fontSize: 76, lineHeight: 1.12, letterSpacing: '-0.035em', color: '#fff', textShadow: '0 2px 6px rgba(20,8,4,.6), 0 0 30px rgba(20,8,4,.5)'}}>{cap.map((w, k) => <React.Fragment key={k}>{k ? ' ' : ''}<span style={{opacity: t >= w.t - 0.05 ? 1 : 0}}>{w.w}</span></React.Fragment>)}</div>}
    <Audio src={staticFile('voice.wav')} /><Audio src={staticFile('sfx.wav')} />
  </AbsoluteFill>;
};
