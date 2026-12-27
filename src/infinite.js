import {desktop, mobile} from './gallery-assets/frames.js'

// Centre, width and relative depth of each print, indexed in SPEC order.
const wide = [
  [84,44,13,1], [34,15,12,0], [91,12,10,-1], [69,65,16,1],
  [73,28,12,-1], [25,81,18,1], [41,58,14,1], [10,70,10,0],
  [54,89,10,-1], [56,38,19,2], [25,40,16,2], [57,10,9,-1],
  [14,48,9,-1], [87,83,12,0], [11,17,17,2]
]
const narrow = [
  [85,11,20,1], [31,23,20,0], [67,23,23,1], [36,56,22,0],
  [79,83,28,2], [66,60,24,1], [85,36,17,-1], [90,64,15,-1],
  [52,75,20,0], [51,39,26,2], [14,37,18,1], [49,10,19,-1],
  [14,62,20,0], [27,84,24,1], [14,11,23,2]
]
const clamp = (x, min, max) => Math.min(max, Math.max(min, x))
// The world repeats every 1.94 viewport lengths. At the widest view
// the period is 1.358 lengths, wider than the viewport plus the widest
// artwork (1.358 * .28 * .84). Wrapping is always outside the clip.
const period = 1.94
const wrap = n => n - Math.floor(n + .5)
const home = () => ({x:0, y:0, z:.8})

export function mountGallery(openCase, availableCases) {
  const section = document.getElementById('gallery')
  const compact = matchMedia('(max-width:639px)')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const listen = (node, type, fn, options) => node.addEventListener(type, fn, {...options,signal:events.signal})
  section.classList.add('infinite')
  section.setAttribute('aria-label','Кейсы')
  section.style.aspectRatio = compact.matches ? '320 / 543' : '1200 / 1173'
  section.innerHTML = compact.matches ? mobile : desktop
  const field = section.querySelector('[data-gallery-field]')
  const rail=document.createElement('div')
  rail.className='gallery-exit'
  const onward=document.createElement('a')
  onward.href='#contacts'
  onward.textContent='Дальше ↓'
  rail.append(onward)
  section.append(rail)
  listen(onward,'click',e=>{
    const contacts=document.getElementById('contacts')
    if(!contacts)return
    e.preventDefault()
    contacts.tabIndex=-1
    contacts.focus({preventScroll:true})
    contacts.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'})
  })
  // Native page scroll remains available in the margins and on the link.
  listen(document,'pointerdown',()=>section.classList.remove('gallery-keyboard'),{capture:true})
  listen(document,'keydown',e=>{
    if(e.key==='Tab'||e.key.startsWith('Arrow')||e.key==='Enter'||e.key===' ')
      section.classList.add('gallery-keyboard')
  },{capture:true})
  field.tabIndex = 0
  field.setAttribute('role','group')
  field.setAttribute('aria-label','Галерея. Стрелки перемещают поле, плюс и минус меняют масштаб, ноль возвращает общий план. Tab выбирает кейс.')
  const cards = [...field.querySelectorAll('button[data-case]')]
  const items = cards.map(card => {
    const index = +card.dataset.case
    card.disabled = availableCases != null && !availableCases.includes(index)
    card.setAttribute('aria-haspopup','dialog')
    const [x,y,width,depth] = (compact.matches ? narrow : wide)[index]
    const size = width * period * .84
    Object.assign(card.style,{left:'0',top:'0',width:size+'%',height:'auto',aspectRatio:'204 / 253',zIndex:depth+3})
    return {card,index,x:x/100-.5,y:y/100-.5,size:size/100,depth}
  })
  let w,h, camera=home(), target=home(), frame=0, last=0, flight, active
  const pointers=new Map()
  let gesture, moved=false, vx=0, vy=0, lastMove=0
  // The nearest instance of each work is the only one needed in the DOM.
  function pose(item, c) {
    const sx=w*period*c.z, sy=h*period*c.z
    return {
      x:wrap(item.x+c.x/sx)*sx,
      y:wrap(item.y+c.y/sy)*sy,
      z:c.z
    }
  }
  function draw() {
    for(const item of items) {
      const {x,y,z}=pose(item,camera)
      const width=item.size*w
      item.card.style.transform='translate3d('+(w/2+x-width/2)+'px,'+(h/2+y-width*253/408)+'px,0) scale('+z+')'
    }
  }
  function measure() {
    if(!field.clientWidth || !field.clientHeight)return
    const oldW=w || field.clientWidth
    w=field.clientWidth
    h=field.clientHeight
    for(const c of new Set([camera,target,active?.before].filter(Boolean))){
      c.x*=w/oldW
      c.y*=w/oldW
    }
    draw()
  }
  measure()
  const resize=new ResizeObserver(measure)
  resize.observe(field)
  function stop(){
    cancelAnimationFrame(frame)
    frame=last=0
    target={...camera}
  }
  function tick(now){
    frame=0
    const dt=last ? Math.min(60,now-last) : 16
    last=now
    const factor=reduced.matches ? 1 : 1-Math.exp(-dt/(pointers.size?30:110))
    for(const key of ['x','y','z'])camera[key]+=(target[key]-camera[key])*factor
    if(Math.abs(target.x-camera.x)+Math.abs(target.y-camera.y)+w*Math.abs(target.z-camera.z)<.1){
      camera={...target}
      last=0
    } else frame=requestAnimationFrame(tick)
    draw()
  }
  function pan(x,y,z=target.z){
    target={x,y,z}
    if(!frame) frame=requestAnimationFrame(tick)
  }
  function zoom(amount, x=0, y=0){
    const z=clamp(target.z*amount,.7,1.65)
    pan(x+(target.x-x)*z/target.z,y+(target.y-y)*z/target.z,z)
  }
  function fly(to, done, duration=580){
    stop()
    const from={...camera}, start=performance.now()
    function step(now){
      const t=reduced.matches ? 1 : clamp((now-start)/duration,0,1)
      const f=t*t*(3-2*t)
      for(const key of ['x','y','z'])camera[key]=from[key]+(to[key]-from[key])*f
      draw()
      if(t<1)flight=requestAnimationFrame(step)
      else {camera={...to};target={...to};draw();done()}
    }
    step(start)
  }
  function select(item){
    if(active || item.card.disabled) return
    const rect=field.getBoundingClientRect()
    const visibleY=(Math.max(rect.top,0)+Math.min(rect.bottom,innerHeight))/2-rect.top-h/2
    const visibleH=Math.min(rect.bottom,innerHeight)-Math.max(rect.top,0)
    const z=Math.max(camera.z,Math.min(w*.74,visibleH*.66)/(w*item.size))
    const point=pose(item,camera)
    const ratio=z/camera.z
    active={before:{...camera},item}
    item.card.dataset.chosen=''
    fly({x:(camera.x-point.x)*ratio,y:visibleY+(camera.y-point.y)*ratio,z},()=>{
      const close=()=>{
        item.card.removeEventListener('caseclosed',close)
        fly(active.before,()=>{
          delete item.card.dataset.chosen
          active=null
          if(compact.matches!==section.classList.contains('compact-gallery')) remount()
        },75)
      }
      item.card.addEventListener('caseclosed',close)
      if(openCase(item.index,item.card)===false)close()
    })
  }
  function local(e){
    const r=field.getBoundingClientRect()
    return {x:e.clientX-r.left-w/2,y:e.clientY-r.top-h/2}
  }
  function centre(){
    const [a,b]=pointers.values()
    return b ? {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))} : {...a,d:1}
  }
  listen(field,'pointerdown',e=>{
    if(active || e.button!==0 || pointers.size>=2)return
    if(!pointers.size){stop();moved=false}
    pointers.set(e.pointerId,local(e))
    e.target.setPointerCapture(e.pointerId)
    gesture=centre()
    if(pointers.size===2)moved=true
    lastMove=e.timeStamp
    vx=vy=0
  })
  listen(field,'pointermove',e=>{
    if(!pointers.has(e.pointerId))return
    pointers.set(e.pointerId,local(e))
    const p=centre(),dx=p.x-gesture.x,dy=p.y-gesture.y
    if(!moved && Math.hypot(dx,dy)<7)return
    moved=true
    section.classList.add('gallery-dragging')
    if(pointers.size===2)zoom(p.d/gesture.d,gesture.x,gesture.y)
    pan(target.x+dx,target.y+dy)
    const dt=Math.max(8,e.timeStamp-lastMove)
    vx=dx/dt
    vy=dy/dt
    lastMove=e.timeStamp
    gesture=p
  })
  function release(e){
    if(!pointers.delete(e.pointerId))return
    if(pointers.size) {gesture=centre();vx=vy=0;return}
    section.classList.remove('gallery-dragging')
    if(moved && e.type==='pointerup' && e.timeStamp-lastMove<70 && !reduced.matches)
      pan(target.x+clamp(vx,-2,2)*Math.min(130,w*.135),target.y+clamp(vy,-2,2)*Math.min(130,h*.135))
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(field,name,release)
  listen(field,'click',e=>{
    if(active || (moved && e.detail))return
    const item=items.find(i=>i.card===e.target.closest('button'))
    if(item)select(item)
  })
  listen(field,'dblclick',e=>{
    if(active || moved || e.target!==field)return
    const p=local(e)
    if(target.z>1.2)zoom(.7/target.z,p.x,p.y)
    else zoom(2,p.x,p.y)
  })
  listen(field,'wheel',e=>{
    e.preventDefault()
    if(active)return
    const unit=e.deltaMode===1?16:e.deltaMode===2?h:1
    if(e.ctrlKey||e.metaKey||e.altKey){
      const p=local(e)
      zoom(Math.exp(-e.deltaY*unit*.009),p.x,p.y)
    }else{
      const horizontal=e.shiftKey && !e.deltaX
      pan(target.x-(horizontal?e.deltaY:e.deltaX)*unit,target.y-(horizontal?0:e.deltaY)*unit)
    }
  },{passive:false})
  listen(field,'keydown',e=>{
    if(active||e.ctrlKey||e.metaKey||e.altKey)return
    const step=Math.min(w,h)*.15
    const action={
      ArrowLeft:()=>pan(target.x+step,target.y),ArrowRight:()=>pan(target.x-step,target.y),
      ArrowDown:()=>pan(target.x,target.y-step),ArrowUp:()=>pan(target.x,target.y+step),
      '+':()=>zoom(1.25),'=':()=>zoom(1.25),'-':()=>zoom(.8),'0':()=>zoom(.8/target.z),Escape:()=>zoom(.7/target.z)
    }[e.key]
    if(action){e.preventDefault();action()}
  })
  listen(field,'focusin',e=>{
    if(active || !e.target.matches(':focus-visible'))return
    const item=items.find(i=>i.card===e.target)
    if(!item)return
    const p=pose(item,camera)
    if(Math.abs(p.x)+w*item.size*p.z/2>w/2 || Math.abs(p.y)+w*item.size*p.z*.62>h/2)
      pan(camera.x-p.x,camera.y-p.y,camera.z)
  })
  section.classList.toggle('compact-gallery',compact.matches)
  let next
  function dispose(){
    stop()
    cancelAnimationFrame(flight)
    events.abort()
    resize.disconnect()
    section.classList.remove('infinite','compact-gallery','gallery-dragging','gallery-keyboard')
  }
  function remount(){
    if(active)return
    dispose()
    next=mountGallery(openCase,availableCases)
  }
  listen(compact,'change',remount)
  return ()=>next ? next() : dispose()
}
