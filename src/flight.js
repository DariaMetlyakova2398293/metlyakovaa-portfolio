// Lateral position and elevation at the plane of the camera's focus.
// Each successive print sits one depth interval behind its predecessor.
const route=[
 [0,-.24,-.125],[14,.24,.135],[1,-.215,.17],[11,.265,-.15],
 [2,-.26,-.09],[7,.20,.14],[6,-.215,.155],[3,.25,-.13],
 [13,-.26,-.135],[10,.225,.16],[9,-.23,.135],[12,.27,-.11],
 [4,-.27,-.085],[5,.205,.135],[8,-.195,.145]
]
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
export function mountGallery(openCase,available){
 const root=document.querySelector('#gallery')
 let previews,desktop,mobile,loading=false,warmup
 async function hydrate(){
   if(loading||desktop)return
   loading=true
   try{
     const [assets,frames]=await Promise.all([
       import('./gallery-assets/previews.js'),import('./gallery-assets/frames.js')
     ])
     previews=assets.previews
     desktop=frames.desktop
     mobile=frames.mobile
     warmup?.disconnect()
     setup()
   }finally{loading=false}
 }
 function watchApproach(){
   if(desktop||loading)return
   warmup?.disconnect()
   // IntersectionObserver percentage margins use width, not height.
   warmup=new IntersectionObserver(entries=>{
     if(entries.some(entry=>entry.isIntersecting))hydrate()
   },{rootMargin:Math.ceil(innerHeight*2)+'px 0px'})
   warmup.observe(root)
 }
 root.classList.add('flight')
 root.setAttribute('aria-label','Кейсы')
 const phone=matchMedia('(max-width:639px)')
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 let cards=[],locked=false,frame=0,step=0,position=-1,stage,remake=false
 let w=0,h=0,printWidth=0,compact=false,inView=false,lastWidth=0,lastHeight=0
 const observer=new IntersectionObserver(entries=>{
   inView=entries[entries.length-1].isIntersecting
   if(locked)return
   if(inView){
     if(!desktop)hydrate()
     position=-1
     schedule()
   }else{
     cancelAnimationFrame(frame)
     frame=0
     for(const {button} of cards)button.style.willChange=''
   }
 })
 observer.observe(root)
 function setup(){
   if(locked){remake=true;return}
   root.classList.toggle('rest',quiet.matches)
   stage=document.createElement('div')
   stage.className='flight-stage'
   if(!desktop){
     // Reserve the sticky route and the reduced-motion grid before fetching art.
     stage.innerHTML='<div data-gallery-field>'+route.map(()=>'<button type="button" disabled data-case data-pending></button>').join('')+'</div>'
     cards=[]
     lastWidth=lastHeight=0
     root.replaceChildren(stage)
     measure()
     return
   }
   // Rewrite URLs before the parser can request full-resolution case files.
   // The two designs share the same 204:253 print. Use the full-size
   // vector masters for both so the frame stays thin on narrow screens.
   const split='<div data-gallery-field>'
   const artwork=phone.matches?mobile.split(split)[0]+split+desktop.split(split)[1]:desktop
   // The original border layers in all 15 frames are byte-identical.
   stage.innerHTML=artwork
     .replace(/169-(?:2790|2794|2799|2803|2807|2812|2817|2822|2827|2832|2837|2842|2847|2851)\.svg/g,'169-2785.svg')
     .replace(/169-(?:2791|2795|2800|2804|2808|2813|2818|2823|2828|2833|2838|2843|2848|2852)\.svg/g,'169-2786.svg')
     .replaceAll('loading="lazy"','loading="eager"')
     .replace(/src="([^"]+)"/g,(_,src)=>'src="'+(previews[src]||src)+'"')
   const title=document.createElement('div')
   title.className='flight-title'
   title.append(...stage.querySelectorAll('[data-node="169:2780"],[data-node="169:2782"],[data-node="208:334"],[data-node="210:1190"]'))
   stage.append(title)
   const field=stage.querySelector('[data-gallery-field]')
   const buttons=route.map(([id])=>field.querySelector('[data-case="'+id+'"]'))
   field.replaceChildren(...buttons)
   // The two frame layers and several covers share the same URLs.
   // Decode each once and keep the entire print hidden until its layers are ready.
   const decoded=new Map()
   cards=buttons.map((button,i)=>{
     const [id,x,y]=route[i]
     button.disabled=!available.includes(id)
     button.setAttribute('aria-haspopup','dialog')
     button.dataset.pending=''
     button.style.zIndex=buttons.length-i
     const layers=Array.from(button.querySelectorAll('img'),async img=>{
       img.decoding='async'
       img.fetchPriority=i<5 && location.hash==='#gallery'?'high':'auto'
       if(!decoded.has(img.src))decoded.set(img.src,img.decode())
       try {
         await decoded.get(img.src)
         if(!img.complete)await img.decode()
       }
       catch {
         if(img.naturalWidth)return
         const src=img.getAttribute('src')
         img.src=Object.keys(previews).find(key=>previews[key]===src)||src
         await img.decode()
       }
     })
     Promise.all(layers).then(()=>delete button.dataset.pending)
       .catch(error=>console.error('Card image failed',id,error))
     return {button,x,y,hidden:false}
   })
   field.addEventListener('focusin',event=>{
     const button=event.target.closest('button[data-case]')
     if(!button||locked||quiet.matches||!button.matches(':focus-visible'))return
     const rect=button.getBoundingClientRect()
     if(!button.hasAttribute('data-near')||rect.top<0||rect.bottom>innerHeight){
       window.scrollBy({top:root.getBoundingClientRect().top+buttons.indexOf(button)*step,behavior:'instant'})
       draw()
     }
   })
   field.addEventListener('click',event=>{
     const button=event.target.closest('button[data-case]')
     if(!button||locked||button.hasAttribute('data-pending'))return
     if(frame)cancelAnimationFrame(frame)
     frame=0
     locked=true
     const unlock=()=>{
       button.removeEventListener('caseclosed',unlock)
       locked=false
       if(remake){remake=false;setup()}else measure()
     }
     button.addEventListener('caseclosed',unlock)
     if(openCase(Number(button.dataset.case),button)===false)unlock()
   })
   lastWidth=lastHeight=0
   root.replaceChildren(stage)
   measure()
 }
 function measure(){
   if(locked)return
   if(quiet.matches){step=0;root.style.height='';return}
   w=stage.clientWidth
   h=stage.clientHeight
   if(w===lastWidth&&h===lastHeight){schedule();return}
   lastWidth=w
   lastHeight=h
   position=-1
   const oldStep=step
   const offset=-root.getBoundingClientRect().top
   step=Math.round(Math.max(260,h*(phone.matches?.48:.42)))
   root.style.height=h+step*(route.length-1)+'px'
   if(oldStep && oldStep!==step && offset>0 && offset<=oldStep*(route.length-1)){
     window.scrollBy({top:offset*(step/oldStep-1),behavior:'instant'})
   }
   compact=phone.matches
   printWidth=Math.min(w*(compact?.435:.236),h*.326)
   for(const {button} of cards){
     button.style.width=printWidth+'px'
     button.style.height=printWidth*253/204+'px'
   }
   if(frame)cancelAnimationFrame(frame)
   draw()
 }
 function hide(card){
   if(card.hidden)return
   const {button}=card
   button.style.opacity=0
   button.style.pointerEvents='none'
   button.removeAttribute('data-near')
   button.style.willChange=''
   button.style.transform=''
   card.alpha=0
   card.hidden=true
 }
 function draw(){
   frame=0
   if(locked||quiet.matches||!cards.length)return
   const top=root.getBoundingClientRect().top
   const next=Math.min(cards.length-1,Math.max(0,-top/step))
   if(position===next)return
   position=next
   const intro=1-smooth(position/1.35)
   const drift=.022*Math.sin(position*1.6)
   const rise=.018*Math.cos(position*1.3)
   for(let i=0;i<cards.length;i++){
     const card=cards[i]
     const {button,x,y}=card
     const depth=i-position
     const alpha=smooth((5.2-depth)/2.3)*smooth((depth+1.78)/.65)*(i<4?1:1-intro)
     if(!alpha){hide(card);continue}
     // A matched pair on each side starts on one plane. Blend into
     // successive depths without changing the physical size of a print.
     const distance=Math.max(.24,1+.19*intro+depth*.425*(1-intro))
     const lateral=compact?Math.sign(x)*(.23+(Math.abs(x)-.235)*.55):x
     const elevation=compact?Math.sign(y)*(.18+(Math.abs(y)-.13)*.5):y
     // Steer near works past the sides, leaving the title clear.
     const pass=Math.sign(x)*(compact?.28:.12)*smooth(-depth/1.55)
     const settle=i===cards.length-1 ? smooth((position-i+1.6)/1.6) : 0
     const startX=Math.sign(x)*(compact?.245:.166)
     const startY=.048+Math.sign(y)*Math.max(.175,printWidth*.62/h+.017)
     const px=(startX*intro+(lateral+drift)*(1-intro)+pass)*(1-settle)
     const py=(startY*intro+(elevation+rise)*(1-intro))*(1-settle)
     // Cull only after the projected outer edge has fully cleared the
     // viewport. Keep a small safety margin for antialiasing and subpixels.
     if(Math.abs(w*px)>w*.5*distance+printWidth*.5+2){
       hide(card)
       continue
     }
     if(inView&&!button.style.willChange)button.style.willChange='transform, opacity'
     card.hidden=false
     button.style.transform='translate3d(calc(-50% + '+w*px+'px),calc(-50% + '+h*py+'px),'+1000*(1-distance)+'px)'
     if(alpha!==card.alpha)button.style.opacity=alpha
     card.alpha=alpha
     const hit=alpha>.5?'auto':'none'
     if(button.style.pointerEvents!==hit)button.style.pointerEvents=hit

     button.toggleAttribute('data-near',Math.abs(depth)<.55)

   }
 }
 function schedule(){if(inView&&desktop&&!frame&&!locked&&!quiet.matches)frame=requestAnimationFrame(draw)}
 phone.addEventListener('change',setup)
 quiet.addEventListener('change',setup)
 window.addEventListener('resize',()=>{measure();watchApproach()})
 window.addEventListener('scroll',schedule,{passive:true})
 setup()
 watchApproach()
}
