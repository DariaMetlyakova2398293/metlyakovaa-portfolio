import './orbs.js'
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
import {mountSections} from './sections.js'
mountSections()
const narrow=matchMedia('(max-width:639px)')
function mobile(){
 hero.querySelector('.mobile-art')?.remove()
 if(narrow.matches)hero.insertAdjacentHTML('beforeend','<div class="mobile-art" aria-hidden="true">'+mobileHero+'</div>')
}
mobile()
narrow.addEventListener('change',mobile)
async function writeName(){
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const path=hero.querySelector('path'),length=path.getTotalLength()
 hero.classList.add('writing')
 const mobileArt=hero.querySelector('.mobile-art')
 if(mobileArt){
  for(const [id,offset,scale,delay,duration] of [['208:396',0,.34554,0,1050],['208:401',451,.34554,1050,1650]]){
   const el=mobileArt.querySelector('[data-node="'+id+'"]')
   const svg=hero.querySelector('svg').cloneNode(true)
   const mask=svg.querySelector('mask'),key='ink'+id.split(':')[1]
   mask.id=key
   const image=svg.querySelector('image')
   image.setAttribute('href',el.firstChild.getAttribute('src'))
   image.setAttribute('x',offset)
   image.setAttribute('width',id==='208:396'?433:749)
   image.setAttribute('height',id==='208:396'?437:378)
   svg.setAttribute('viewBox',offset+' 0 '+image.getAttribute('width')+' '+image.getAttribute('height'))
   svg.setAttribute('preserveAspectRatio','none')
   svg.style.height='100%'
   image.style.mask='url(#'+key+')'
   const line=svg.querySelector('path')
   line.setAttribute('d',line.getAttribute('d').split('M455')[id==='208:396'?0:1].replace(/^ /,'M455 '))
   const len=line.getTotalLength()
   line.style.strokeDasharray=len
   el.replaceChildren(svg)
   line.animate([{strokeDashoffset:len},{strokeDashoffset:0}],{delay,duration,fill:'backwards'}).finished.then(()=>image.style.mask='none')
  }
  for(const e of mobileArt.querySelectorAll('.fig-FRAME'))e.animate([{opacity:0},{opacity:1}],{delay:2700,duration:350,fill:'backwards'})
 }
 path.style.strokeDasharray=length
 path.animate([{strokeDashoffset:length},{strokeDashoffset:0}],{duration:2700,easing:'ease-in-out'}).finished.finally(()=>{
   hero.classList.remove('writing')
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const balls=[...hero.querySelectorAll(narrow.matches?'.mobile-art .fig-ELLIPSE':'.dots i')]
   balls.sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left)
   balls.forEach((ball,i)=>ball.animate([
     {scale:'0',opacity:0},{scale:'1.12',opacity:1,offset:.60},
     {scale:'.96',opacity:1,offset:.83},{scale:'1',opacity:1}
   ],{duration:445,delay:i*24,easing:'ease-out',fill:'backwards'}))
 })
}
}
import {loadIntro} from './loader.js'
hero.classList.add('loading')
loadIntro().finally(()=>{
 writeName()
 hero.classList.remove('loading')
})
import {openCase,availableCases} from './cases.js'
const version=new URLSearchParams(location.search).get('gallery')
const {mountGallery}=await (version==='experimental'?import('./experimental.js'):version==='classic'?import('./gallery.js'):import('./infinite.js'))
mountGallery(openCase,availableCases)

if(location.hash==='#gallery')document.getElementById('gallery').scrollIntoView()
