import {phoneLimits,fitPhoneOrb} from './orbs.js'
// Runtime
export async function loadIntro() {
  const mobile = matchMedia('(max-width:639px)').matches
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const overlay = document.querySelector('.intro-cover')
  const main = document.querySelector('main')
  overlay.querySelector(mobile?'.wide':'.compact').remove()
  const stage = overlay.firstElementChild
  stage.classList.remove('wide','compact')
  function constrain() {
    const bounds=overlay.getBoundingClientRect()
    const frame=stage.getBoundingClientRect()
    if(!frame.width||!frame.height)return
    const limits = mobile && phoneLimits(overlay)
    for(const orb of stage.querySelectorAll('.fig-ELLIPSE')){
      const box=orb.getBoundingClientRect()
      if (mobile) {
        fitPhoneOrb(orb,frame,limits,box)
        continue
      }
      const x=Math.max(1,Math.min(box.left,bounds.width-box.width-1))
      const y=Math.max(1,Math.min(box.top,bounds.height-box.height-1))
      if(x!==box.left)orb.style.left=100*(x-frame.left)/frame.width+'%'
      if(y!==box.top)orb.style.top=100*(y-frame.top)/frame.height+'%'
    }
  }
  const viewport = mobile && window.visualViewport
  if (viewport) {
    viewport.addEventListener('resize',constrain)
    viewport.addEventListener('scroll',constrain)
  }
  if(mobile) constrain()
  const keepInside = new ResizeObserver(constrain)
  keepInside.observe(overlay)
  keepInside.observe(stage)
  const digits=overlay.querySelector('.intro-count')
  digits.replaceChildren()
  const shapes = [[35,210],[19,204],[27,207],[27,210],[29,204],[28,207],[28,208],[25,206],[29,210],[28,208],[40,207]]
  // The straight strokes share a baseline. Round strokes extend below it.
  const baseline = [0,3,3,0,3,0,0,3,0,0,1.5]
  const slots = [ -14, 14, 50, 89 ]
  const files=shapes.map((_,i)=>'./preloader-digits/'+(i===10?'percent':i)+'.svg')
  const readyGlyphs=files.map(src=>{const img=new Image();img.src=src;return img.decode()})
  const glyphs=slots.map((center,slot)=>shapes.map(([w,h],i)=>{
    if(slot===3 ? i!==10 : i===10 || (slot===0 && i!==1)) return null
    const glyph=document.createElementNS(digits.namespaceURI,'image')
    const attrs={href:files[i],x:center-w/2,y:210-h-baseline[i],width:w,height:h,visibility:slot===3?'visible':'hidden'}
    for(const [key,value] of Object.entries(attrs)) glyph.setAttribute(key,value)
    digits.append(glyph)
    return glyph
  }))
  let previous, timer, tick
  function display(value) {
    if(previous===value) return
    const chars=String(value).padStart(3)
    const old=String(previous??'').padStart(3)
    for(let i=0;i<3;i++){
      if(chars[i]===old[i])continue
      glyphs[i][old[i]]?.setAttribute('visibility','hidden')
      glyphs[i][chars[i]]?.setAttribute('visibility','visible')
    }
    previous=value
    overlay.setAttribute('aria-valuenow',value)
  }
  try {
    display(1)
    const images=[...overlay.querySelectorAll('img'),...document.querySelectorAll('#hero img')]
    let done=0
    const ready=Promise.allSettled([...readyGlyphs,...images.map(async img=>{
      try {await img.decode()} finally {done++}
    })])
    const start=performance.now()
    const duration=reduce?0:1150
    if(!reduce){
      tick=setInterval(()=>{
        const elapsed=(performance.now()-start)/duration
        display(Math.max(1,Math.floor(Math.min(.99,elapsed,done/Math.max(1,images.length))*100)))
      },12)
    }
    await Promise.race([
      Promise.all([ready,new Promise(resolve=>setTimeout(resolve,duration))]),
      new Promise(resolve=>{ timer=setTimeout(resolve,4000) })
    ])
    clearInterval(tick)
    display(100)
    if(!reduce) await new Promise(resolve=>setTimeout(resolve,110))
  } finally {
    clearInterval(tick)
    clearTimeout(timer)
    keepInside.disconnect()
    if (viewport) {
      viewport.removeEventListener('resize',constrain)
      viewport.removeEventListener('scroll',constrain)
    }
    overlay.remove()
    if(main) main.inert=false
  }
}
