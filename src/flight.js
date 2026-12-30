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
 const phone=matchMedia('(orientation:portrait)')
 const largeHeading=matchMedia('(orientation:landscape) and (min-height:560px)')
 let headingHeight=0
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 let cards=[],locked=false,frame=0,step=0,position=-1,stage,remake=false
 let w=0,h=0,printWidth=0,compact=false,inView=false
 let field,stageHeight=0,clipHalf=0,perspective=1000,depthStep=425,onRoute=false,restoring=0,originY=0
 const sizes=new ResizeObserver(()=>measure())
 const observer=new IntersectionObserver(entries=>{
   inView=entries[entries.length-1].isIntersecting
   if(locked)return
   if(inView){
     if(!desktop)hydrate()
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
   sizes.disconnect()
   root.classList.toggle('rest',quiet.matches)
   stage=document.createElement('div')
   stage.className='flight-stage'
   if(!desktop){
     // Reserve the sticky route and the reduced-motion grid before fetching art.
     stage.innerHTML='<div data-gallery-field>'+route.map(()=>'<button type="button" disabled data-case data-pending></button>').join('')+'</div>'
     cards=[]
     attachStage()
     return
   }
   // Rewrite URLs before the parser can request full-resolution case files.
   // The two designs share the same 204:253 print. Use the full-size
   // vector masters for both so the frame stays thin on narrow screens.
   const split='<div data-gallery-field>'
   // Swap only the artwork via CSS. The camera, decoded images, focused
   // element and dialog return target survive a change of orientation.
   const [landscape,prints]=desktop.split(split)
   const portrait=mobile.split(split)[0]
   const artwork='<div class="flight-decor wide-art">'+landscape+'</div>'+
     '<div class="flight-decor tall-art">'+portrait+'</div>'+split+prints
   // The original border layers in all 15 frames are byte-identical.
   stage.innerHTML=artwork
     .replace(/fig\/(?:169-2780|208-334)\.svg/g,'section-assets/heading-cases.svg')
     .replace(/169-(?:2790|2794|2799|2803|2807|2812|2817|2822|2827|2832|2837|2842|2847|2851)\.svg/g,'169-2785.svg')
     .replace(/169-(?:2791|2795|2800|2804|2808|2813|2818|2823|2828|2833|2838|2843|2848|2852)\.svg/g,'169-2786.svg')
     .replaceAll('loading="lazy"','loading="eager"')
     .replace(/src="([^"]+)"/g,(_,src)=>'src="'+(previews[src]||src)+'"')
   for(const decor of stage.querySelectorAll('.flight-decor')){
     const title=document.createElement('div')
     title.className='flight-title'
     title.append(...decor.querySelectorAll('[data-node="169:2780"],[data-node="169:2782"],[data-node="208:334"],[data-node="210:1190"]'))
     decor.append(title)
   }
   field=stage.querySelector('[data-gallery-field]')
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
   attachStage()
 }
 function attachStage(){
   root.replaceChildren(stage)
   field=stage.querySelector('[data-gallery-field]')
   w=h=0
   sizes.observe(field)
   sizes.observe(stage)
   // Other sections also reflow at the phone/tablet breakpoint.
   for(let section=root.previousElementSibling;section;section=section.previousElementSibling)sizes.observe(section)
   measure()
 }
 function measure(){
   if(quiet.matches){step=0;root.style.height='';onRoute=false;return}
   const width=field.clientWidth,height=field.clientHeight
   const outerHeight=stage.clientHeight
   if(!width||!height)return
   const offset=-root.getBoundingClientRect().top
   const moved=Math.abs(scrollY-offset-originY)>.6
   originY=scrollY-offset
   const retain=onRoute && position>=0
   const titleHeight=largeHeading.matches ? stage.querySelector('.wide-art [data-node="169:2780"]')?.getBoundingClientRect().height||0 : 0
   const changed=w!==width||h!==height||outerHeight!==stageHeight||compact!==phone.matches||headingHeight!==titleHeight
   if(changed){
     headingHeight=titleHeight
     w=width
     h=height
     compact=phone.matches
     stageHeight=outerHeight
     clipHalf=Math.max(field.offsetLeft+w/2,stage.clientWidth-field.offsetLeft-w/2)
     step=Math.round(Math.max(260,h*(compact?.48:.42)))
     root.style.height=stageHeight+step*(route.length-1)+'px'
     printWidth=Math.min(w*(compact?.435:.236),h*(compact?.294:.326))
     // Keep the projection ratio and scale its depth with the available field.
     perspective=Math.round(Math.max(360,h*(compact?1000/844:1000/760)))
     // A shallow landscape viewport needs more room between successive
     // planes while keeping the same angular scale of the focused print.
     depthStep=perspective*(.425+.04*clamp((w/h-1.6)/.25))

     for(const {button} of cards){
       button.style.width=printWidth+'px'
       button.style.height=printWidth*253/204+'px'
     }
   }
   // Reposition against the new gallery origin, not the old page offset.
   // Native dialog remains open, so the target must update behind it too.
   // A Safari toolbar resize alone must never undo a fresh finger scroll.
   if(retain && (changed||moved)&&Math.abs(position*step-offset)>.6){
     // Safari rounds fractional relative scrolls down on every rotation.
     // Use an absolute pixel target and verify once after viewport clamping.
     const restore=()=>{
       const y=Math.round(root.getBoundingClientRect().top+scrollY+position*step)
       if(scrollY!==y)window.scrollTo({top:y,behavior:'instant'})
     }
     restore()
     cancelAnimationFrame(restoring)
     restoring=requestAnimationFrame(()=>{restore();restoring=0})
   }
   if(!changed)return
   if(frame)cancelAnimationFrame(frame)
   frame=0
   const next=retain?position:Math.max(0,Math.min(route.length-1,offset/step))
   if(!retain)onRoute=offset>=-.6&&offset<=step*(route.length-1)+.6
   paint(next)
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
   if(locked||restoring||quiet.matches||!cards.length)return
   const top=root.getBoundingClientRect().top
   const next=Math.min(cards.length-1,Math.max(0,-top/step))
   onRoute=top<=.6&&-top<=step*(cards.length-1)+.6
   if(Math.abs(position-next)*step<=.55)return
   paint(next)
 }
 function paint(next){
   position=next
   const intro=1-smooth(position/1.35)
   const drift=.022*Math.sin(position*1.6)
   const rise=.018*Math.cos(position*1.3)
   // Lower the opening pair of rows as one. As the lower prints approach
   // the camera they need to clear the bottom of the screen again.
   const drop=headingHeight ? headingHeight-h*.185 : 0
   for(let i=0;i<cards.length;i++){
     const card=cards[i]
     const {button,x,y}=card
     const depth=i-position
     const alpha=smooth((5.2-depth)/2.3)*smooth((depth+1.78)/.65)*(i<4?1:1-intro)
     if(!alpha){hide(card);continue}
     // A matched pair on each side starts on one plane. Blend into
     // successive depths without changing the physical size of a print.
     const z=Math.min(.76*perspective,-.19*perspective*intro-depth*depthStep*(1-intro))
     const distance=1-z/perspective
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
     if(Math.abs(w*px)>clipHalf*distance+printWidth*.5+2){
       hide(card)
       continue
     }
     if(inView&&!button.style.willChange)button.style.willChange='transform, opacity'
     card.hidden=false
     // Project the same 3D plane explicitly. WebKit sometimes flattens
     // perspective on sticky parents when compositing after rotation.
     const scale=1/distance
     const focusDrop=y<0 ? drop : Math.min(drop,h*.038)
     const offset=drop*intro+(focusDrop*(1-settle)+drop*.72*settle)*(1-intro)
     button.style.transform='translate3d(calc(-50% + '+w*px*scale+'px),calc(-50% + '+(h*py*scale+offset)+'px),0) scale('+scale+')'
     if(alpha!==card.alpha)button.style.opacity=alpha
     card.alpha=alpha
     const hit=alpha>.5?'auto':'none'
     if(button.style.pointerEvents!==hit)button.style.pointerEvents=hit

     button.toggleAttribute('data-near',Math.abs(depth)<.55)

   }
 }
 function schedule(){if(inView&&desktop&&!frame&&!locked&&!quiet.matches)frame=requestAnimationFrame(draw)}
 quiet.addEventListener('change',setup)
 window.addEventListener('resize',()=>{measure();watchApproach()})
 window.addEventListener('scroll',schedule,{passive:true})
 setup()
 watchApproach()
}
