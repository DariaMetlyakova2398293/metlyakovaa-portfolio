// Pointer capture stays on the selected layer, even outside the frame.
const selector = '.intro-stage .fig-ELLIPSE, #hero .dots i, #hero .fig-ELLIPSE, #blog .sec-orb, #contacts .sec-orb'
const active = new Map()
const clamp = (x,end) => Math.max(0, Math.min(x,end))
let order = 10
// Use the visible part of the layout viewport, including the browser's
// pan offset during zoom. Keep the outside edge of the stroke inside it.
export function phoneLimits(area) {
  const box=area.getBoundingClientRect()
  const viewport=window.visualViewport
  const x=viewport?.offsetLeft || 0, y=viewport?.offsetTop || 0
  const style=getComputedStyle(area)
  const inset=side=>(parseFloat(style.getPropertyValue('--safe-'+side)) || 0)+1.5
  return {
    left:Math.max(box.left,x)+inset('left'),
    top:Math.max(box.top,y)+inset('top'),
    right:Math.min(box.right,x+(viewport?.width || innerWidth))-inset('right'),
    bottom:Math.min(box.bottom,y+(viewport?.height || innerHeight))-inset('bottom')
  }
}

export function fitPhoneOrb(orb,frame,limits,box,x=box.left,y=box.top) {
  const r=Math.max(box.width,box.height)/2
  const cx=Math.max(limits.left+r,Math.min(x+r,limits.right-r))
  const cy=Math.max(limits.top+r,Math.min(y+r,limits.bottom-r))
  if (Math.abs(cx-r-box.left)>.01 || Math.abs(cy-r-box.top)>.01) {
    // Drop the initial pair offset when switching to absolute pointer coordinates.
    orb.dataset.placed=''
    orb.style.left=100*(cx-r-frame.left)/frame.width+'%'
    orb.style.top=100*(cy-r-frame.top)/frame.height+'%'
  }
  return [cx,cy]
}

document.addEventListener('pointerdown', e => {
  const orb = e.target.closest(selector)
  if (!orb || e.button !== 0 || orb.hasAttribute('data-held')) return
  const area = orb.closest('section,.intro-cover')
  if(area.id==='contacts' || (area.id==='hero' && orb.closest('.mobile-art')))orb.getAnimations().forEach(a=>a.finish())
  const box = orb.getBoundingClientRect()
  const svg = orb.ownerSVGElement
  if (svg) svg.append(orb)
  else orb.style.zIndex = ++order
  orb.dataset.held = ''
  orb.setPointerCapture(e.pointerId)
  const origin=area.getBoundingClientRect()
  active.set(e.pointerId, {orb,area,svg,color:ink(orb),x:box.left-origin.left+box.width/2,y:box.top-origin.top+box.height/2,dx:e.clientX-box.left,dy:e.clientY-box.top})
  e.preventDefault()
})
document.addEventListener('pointermove', e => {
  const drag = active.get(e.pointerId)
  if (!drag) return
  drag.point=e
  if(!drag.frame)drag.frame=requestAnimationFrame(()=>move(drag))
})
function move(drag){
  drag.frame=0
  const e=drag.point
  if(!drag.orb.isConnected)return
  const {orb,area,svg,dx,dy} = drag
  const bounds = area.getBoundingClientRect()
  const box = orb.getBoundingClientRect()
  if ((area.id==='hero'||area.classList.contains('intro-cover')) && orb.dataset.node?.startsWith('208:')) {
    const [cx,cy]=fitPhoneOrb(orb,orb.offsetParent.getBoundingClientRect(),phoneLimits(area),box,e.clientX-dx,e.clientY-dy)
    splash(drag,cx-bounds.left,cy-bounds.top,box.width/2)
    return
  }
  const margin = area.classList.contains("intro-cover") ? 1 : 0
  const x = margin+clamp(e.clientX-dx-bounds.left-margin,bounds.width-box.width-2*margin)
  const y = margin+clamp(e.clientY-dy-bounds.top-margin,bounds.height-box.height-2*margin)
  splash(drag,x+box.width/2,y+box.height/2,box.width/2)
  if (svg) {
    const scale = svg.getScreenCTM()
    orb.setAttribute('x',orb.x.baseVal.value+(bounds.left+x-box.left)/scale.a)
    orb.setAttribute('y',orb.y.baseVal.value+(bounds.top+y-box.top)/scale.d)
  } else {
    const frame = orb.offsetParent.getBoundingClientRect()
    orb.style.left = 100*(bounds.left+x-frame.left)/frame.width+'%'
    orb.style.top = 100*(bounds.top+y-frame.top)/frame.height+'%'
  }
}
function release(e) {
  const drag = active.get(e.pointerId)
  if (!drag) return
  if(drag.frame){
    cancelAnimationFrame(drag.frame)
    move(drag)
  }
  delete drag.orb.dataset.held
  active.delete(e.pointerId)
}
for (const name of ['pointerup','pointercancel','lostpointercapture']) document.addEventListener(name, release)

// Paint only while the pointer moves. Each drop has a fixed landing spot.
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const blue = new Set('169:2952 169:2964 169:2954 169:2959 174:6078 174:6079 174:6080 208:319 208:337 208:342 208:344 208:347 208:345 208:403 208:404 208:440 208:411 208:409 208:439'.split(' '))
function ink(orb){
  if(orb.closest('#blog'))return /1ada95|eb0ae7|fd38e3/.test(orb.querySelector('img').src)?'#ff609f':'white'
  if(orb.dataset.ink)return orb.dataset.ink
  if(orb.dataset.node)return blue.has(orb.dataset.node)?'#281ce3':'#ff609f'
  if(orb.ownerSVGElement)return /Ellipse (15_2|20|42)$/.test(decodeURIComponent(orb.href.baseVal))?'white':'#281ce3'
  return /1ada95|eb0ae7|fd38e3/.test(orb.querySelector('img').src)?'#ff609f':/b0208e/.test(orb.querySelector('img').src)?'#281ce3':'white'
}
const wet = new Set()
function splash(drag,x,y,r){
  if(reduced.matches)return
  const dx=x-drag.x,dy=y-drag.y,d=Math.hypot(dx,dy)
  if(d<Math.max(3,r*.28))return
  const count=Math.min(4,Math.ceil(d/Math.max(5,r*.5)))
  for(let i=0;i<count;i++){
    const t=(i+Math.random())/count
    const spread=(Math.random()-.5)*r*2.35
    const size=Math.max(1,r*(.07+.45*Math.random()**3))
    const drop=document.createElement('i')
    drop.className='paint-drop'
    const left=drag.x+t*dx-dy/d*spread,top=drag.y+t*dy+dx/d*spread
    drop.style.cssText='left:'+left+'px;top:'+top+'px;width:'+size+'px;height:'+size*(1+Math.random()*.55)+'px;background:'+drag.color+';rotate:'+(Math.atan2(dy,dx)-Math.PI/2)+'rad'
    if(wet.size>=48){const first=wet.values().next().value;wet.delete(first);first.cancel()}
    if(drag.area.id==="blog")drag.area.querySelector(".sec-blog-heading").before(drop)
    else drag.area.append(drop)
    const anim=drop.animate([{opacity:.68,scale:'.65'},{opacity:.56,scale:1,offset:.12},{opacity:0,scale:'.92'}],{duration:600+Math.random()*600,easing:'ease-out'})
    wet.add(anim)
    anim.onfinish=anim.oncancel=()=>{wet.delete(anim);drop.remove()}

  }
  drag.x=x;drag.y=y
}
