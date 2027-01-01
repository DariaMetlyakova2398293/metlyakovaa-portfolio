// node primety/stills.mjs <out.png> t1 t2 ... – contact sheet of chosen seconds for a visual check (REEL=folder for another reel)
import {bundle} from '@remotion/bundler';import {selectComposition,renderStill,openBrowser} from '@remotion/renderer';import {execFileSync} from 'child_process';import {mkdtempSync} from 'fs';
const reel=process.env.REEL||'primety',id=reel[0].toUpperCase()+reel.slice(1);
const [out,...ts]=process.argv.slice(2),exe=process.env.CHROME||'/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl=await bundle({entryPoint:new URL(`../${reel}/index.jsx`,import.meta.url).pathname,publicDir:new URL(`../${reel}/public`,import.meta.url).pathname,symlinkPublicDir:true});
const puppeteerInstance=await openBrowser('chrome',{browserExecutable:exe});
const composition=await selectComposition({serveUrl,id,browserExecutable:exe,puppeteerInstance});
const d=mkdtempSync('/tmp/st-');let i=0;
await Promise.all([0,1,2,3].map(async()=>{while(i<ts.length){const k=i++;await renderStill({serveUrl,composition,frame:Math.round(ts[k]*30),output:`${d}/${String(k).padStart(3,'0')}.png`,scale:+(process.env.SCALE||.3),puppeteerInstance,browserExecutable:exe});}}));
await puppeteerInstance.close({silent:true});
execFileSync('ffmpeg',['-v','error','-y','-i',`${d}/%03d.png`,'-vf',`tile=8x${Math.ceil(ts.length/8)}:padding=6`,'-frames:v','1',out]);process.exit(0);
