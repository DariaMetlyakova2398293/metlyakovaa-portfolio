import {fitPhoneOrb} from './orbs.js'
const hero=document.querySelector('#hero')
const positions=[[134.5,298.5],[408.5,110.5],[744.5,332.5],[830.5,75.5],[1101.5,407.5],[1084.5,389.5],[761.5,314.5],[117.5,324.5],[408.5,585.5],[424.5,603.5],[426.5,127.5],[152.5,577.5]]
for(const [index,[x,y]] of positions.entries()){
 const dot=document.createElement('i')
 dot.style.left=(x-17.5)/12+'%'
 dot.style.top=(y-17.5)/7+'%'
 const pink=[1,2,3,5,7,8,9].includes(index)
 dot.dataset.ink=pink?'#ff609f':'#281ce3'
 dot.style.backgroundImage='url(./src/fig/'+(pink?'169-2953':'169-2952')+'.svg)'
 dot.style.backgroundSize='contain'
 hero.querySelector('.dots').append(dot)
}
import {mobileHero} from './mobile.js'

const narrow=matchMedia('(max-width:559px), (max-width:1024px) and (orientation:portrait)')
// Safari can paint page content behind the translucent toolbar outside
// its dynamic viewport. Use the physical CSS screen only on full-width
// portrait phones. Don't expand a small desktop window to monitor height.
function phoneHeight(){
 const fullPhone=narrow.matches && matchMedia('(pointer:coarse) and (orientation:portrait)').matches
   && Math.abs(screen.width-innerWidth)<2
 const height=fullPhone ? screen.height+'px' : ''
 const root=document.documentElement
 if(root.style.getPropertyValue('--phone-height')!==height)root.style.setProperty('--phone-height',height)
}
addEventListener('resize',phoneHeight,{passive:true})
function mobile(){
 phoneHeight()
 if(!narrow.matches){
   for(const img of hero.querySelectorAll('.copy [data-src]'))img.src=img.dataset.src
   const vector=hero.querySelector('h1 image')
   vector.setAttribute('href',vector.dataset.href)
 }
 hero.querySelector('.mobile-art')?.remove()
 if(narrow.matches)hero.insertAdjacentHTML('beforeend','<div class="mobile-art" aria-hidden="true">'+mobileHero+'</div>')
}
mobile()
const heroResize=new ResizeObserver(()=>{
 const art=hero.querySelector('.mobile-art')
 if(!art)return
 const bounds=hero.getBoundingClientRect(),frame=art.getBoundingClientRect()
 const limits={left:bounds.left+2,right:bounds.right-2,top:bounds.top+2,bottom:bounds.bottom-2}
 for(const orb of art.querySelectorAll('.fig-ELLIPSE[data-placed]')){
   fitPhoneOrb(orb,frame,limits,orb.getBoundingClientRect())
 }
})
heroResize.observe(hero)
narrow.addEventListener('change',mobile)
// SVG restarts dash patterns at every moveto. Give each stroke its own
// length and animate only the visible layout, in handwriting order.
function strokes(svg,commands){
 const template=svg.querySelector('path')
 const lines=commands.map(d=>{
   const line=template.cloneNode(false)
   line.setAttribute('d',d)
   template.before(line)
   const length=line.getTotalLength()
   line.style.strokeDasharray=length+' '+(length+40)
   return {line,length}
 })
 template.remove()
 return lines
}
function writeName(){
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 if(quiet.matches)return
 const desktop=hero.querySelector('h1 svg')
 const commands=desktop.querySelector('path').getAttribute('d').trim().split(/\s+(?=M)/)
 const split=commands.findIndex(d=>d.startsWith('M455'))
 const art=hero.querySelector('.mobile-art')
 const lines=[]
 hero.classList.add('writing')
 if(art){
   for(const [id,x,width,height,part] of [
     ['208:396',0,433,437,commands.slice(0,split)],
     ['208:401',451,749,378,commands.slice(split)]
   ]){
     const layer=art.querySelector('[data-node="'+id+'"]')
     const svg=desktop.cloneNode(true)
     const key='ink'+id.split(':')[1]
     svg.querySelector('mask').id=key
     const image=svg.querySelector('image')
     image.setAttribute('href',layer.firstChild.getAttribute('src'))
     // The surname vector starts 33 design pixels below the desktop origin.
     const y=x===0?0:33
     image.setAttribute('x',x)
     image.setAttribute('y',y)
     image.setAttribute('width',width)
     image.setAttribute('height',height)
     svg.setAttribute('viewBox',[x,y,width,height].join(' '))
     svg.setAttribute('preserveAspectRatio','none')
     svg.style.height='100%'
     image.setAttribute('mask','url(#'+key+')')
     layer.replaceChildren(svg)
     lines.push(...strokes(svg,part))
   }
 }else lines.push(...strokes(desktop,commands))
 const msPerUnit=2700/lines.reduce((sum,s)=>sum+s.length,0)
 let delay=0
 const animations=lines.map(({line,length})=>{
   const duration=length*msPerUnit
   const animation=line.animate([
     {strokeDashoffset:length+18,opacity:0},
     {strokeDashoffset:length,opacity:1,offset:.025},
     {strokeDashoffset:0,opacity:1}
   ],{duration,delay,fill:'both'})
   delay+=duration
   return animation
 })
 const visibility=new IntersectionObserver(([entry])=>{
   for(const a of animations){
     if(!entry.isIntersecting&&a.playState==='running')a.pause()
     else if(entry.isIntersecting&&a.playState==='paused')a.play()
   }
 })
 visibility.observe(hero)
 const finish=()=>animations.forEach(animation=>animation.finish())
 narrow.addEventListener('change',finish)
 quiet.addEventListener('change',finish)
 animations.at(-1).finished.then(()=>{
   visibility.disconnect()
   narrow.removeEventListener('change',finish)
   quiet.removeEventListener('change',finish)
   art?.querySelectorAll('image').forEach(image=>image.removeAttribute('mask'))
   hero.classList.remove('writing')
   animations.forEach(a=>a.cancel())
   if(quiet.matches)return
   const frames=hero.querySelectorAll(narrow.matches?'.mobile-art .fig-FRAME':'.copy')
   frames.forEach(el=>el.animate([{opacity:0},{opacity:1}],{duration:350,easing:'ease'}))
   const balls=[...hero.querySelectorAll(narrow.matches?'.mobile-art .fig-ELLIPSE':'.dots i')]
   balls.sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left)
   balls.forEach((ball,i)=>ball.animate([
     {scale:'0',opacity:0},{scale:'1.12',opacity:1,offset:.60},
     {scale:'.96',opacity:1,offset:.83},{scale:'1',opacity:1}
   ],{duration:445,delay:i*24,easing:'ease-out',fill:'backwards'}))
 })
}
import {loadIntro} from './loader.js'
hero.classList.add('loading')
await loadIntro().finally(()=>{
 writeName()
 hero.classList.remove('loading')
})
const {mountSections}=await import('./sections.js?headings=2')
mountSections()
const cases=import('./cases.js')
const version=new URLSearchParams(location.search).get('gallery')
const {mountGallery}=await (version==='experimental'?import('./experimental.js'):version==='classic'?import('./gallery.js'):version==='infinite'?import('./infinite.js'):import('./flight.js?headings=2'))
const {openCase,availableCases}=await cases
mountGallery(openCase,availableCases)

if(location.hash==='#gallery')document.getElementById('gallery').scrollIntoView()
