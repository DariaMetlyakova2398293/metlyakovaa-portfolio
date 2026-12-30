import {phoneLimits,fitPhoneOrb} from './orbs.js'
// Runtime
export async function loadIntro() {
  const portrait = matchMedia('(max-width:559px), (max-width:1024px) and (orientation:portrait)')
  let mobile=portrait.matches
  const overlay = document.querySelector('.intro-cover')
  const main = document.querySelector('main')
  let stage=overlay.querySelector(mobile?'.compact':'.wide')
  function prepareStage(){
    for(const image of stage.querySelectorAll('[data-src]'))image.src=image.dataset.src
  }
  prepareStage()
  function constrain() {
    const bounds=overlay.getBoundingClientRect()
    const frame=stage.getBoundingClientRect()
    if(!frame.width||!frame.height)return
    const limits = mobile && phoneLimits(overlay)
    const balls=Array.from(stage.querySelectorAll('.fig-ELLIPSE'),orb=>[orb,orb.getBoundingClientRect()])
    for(const [orb,box] of balls){
      if (mobile) {
        // The first WebKit viewport can still reflect the previous page.
        // Leave initial positions relative to the stage. Only a dragged
        // circle has explicit coordinates to clamp on viewport changes.
        if(orb.hasAttribute('data-placed'))fitPhoneOrb(orb,frame,limits,box)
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
  let digits=stage.querySelector('.intro-count')
  digits.replaceChildren()
  const shapes = [[35,210],[19,204],[27,207],[27,210],[29,204],[28,207],[28,208],[25,206],[29,210],[28,208],[40,207]]
  // The straight strokes share a baseline. Round strokes extend below it.
  const baseline = [0,3,3,0,3,0,0,3,0,0,1.5]
  const slots = [ -14, 14, 50, 89 ]
  // Original outlines from preloader-digits, no network round trips per digit.
  const outlines=["<path d=\"M18.3428 0C30.4391 0 35 19.2366 35 97.7863C35 181.145 29.8442 210 15.3683 210C3.96601 210 0 191.832 0 110.076C0 26.1832 4.16431 0 18.3428 0ZM17.4504 12.5572C9.91501 12.5572 8.52691 37.1374 8.52691 116.221C8.52691 172.328 9.22096 197.443 16.9547 197.443C24.7875 197.443 26.3739 170.992 26.3739 97.5191C26.3739 39.2748 25.3824 12.5572 17.4504 12.5572Z\" fill=\"black\"/>", "<path d=\"M19 191.45V204H0.895288V191.45H3.18325C5.96859 191.45 6.16754 184.241 6.16754 176.497V35.2461H0V22.9634C6.46597 22.6963 9.45026 10.6806 9.74869 0H13.8272V176.497C13.8272 184.241 14.822 191.45 16.911 191.45H19Z\" fill=\"black\"/>", "<path d=\"M12.956 0C20.967 0 26.011 14.4232 26.011 45.4065C26.011 62.2335 24.5275 77.4581 22.4506 89.4774C18.7912 110.578 12.956 124.734 9.4945 144.766C7.91209 153.848 6.92308 164.532 6.92308 177.352V182.427H21.7582C23.2418 182.427 24.033 178.688 24.033 171.209V167.47H27V207H0V185.098C0 166.668 1.18681 152.779 2.86813 141.561C6.42857 118.324 13.0549 104.702 16.4176 81.4645C17.8022 71.849 18.6923 60.3639 18.6923 46.7419C18.6923 24.5729 16.3187 12.5535 11.3736 12.5535C9 12.5535 6.92308 15.4916 6.92308 20.5665C8.9011 23.5045 10.5824 29.9148 10.5824 39.2632C10.5824 49.9471 8.40659 59.0284 5.34066 59.0284C2.47253 59.0284 0 51.2826 0 36.0581C0 15.4916 4.64835 0 12.956 0Z\" fill=\"black\"/>", "<path d=\"M27 147.748C27 181.947 21.1 210 11.8 210C4.7 210 0 193.702 0 181.412H2.6C3.8 193.435 8.1 197.443 11 197.443C15 197.443 18.3 189.695 18.3 148.55C18.3 118.092 16.5 103.13 12.3 103.13H8.6V89.5038H12.4C15.9 89.5038 17.7 78.2824 17.7 51.8321C17.7 17.3664 14.6 12.5572 11.8 12.5572C9.7 12.5572 7.7 15.229 7.7 20.5725C10.1 22.9771 11.4 29.1221 11.4 39.0076C11.4 53.9695 8.5 61.7176 6 61.7176C3.4 61.7176 0.7 53.7023 0.7 38.4733C0.7 20.3053 4.6 0 12.9 0C19.9 0 25.4 14.6947 25.4 51.5649C25.4 77.7481 22.6 88.4351 18.7 96.9847C22.9 102.595 27 119.427 27 147.748Z\" fill=\"black\"/>", "<path d=\"M28.7979 138.314V150.063H23.7456V176.497C23.7456 184.241 24.554 191.45 26.8781 191.45H29V204H12.8328V191.45H15.1568C17.9861 191.45 18.1882 184.241 18.1882 176.497V150.063H0V136.979L9.39721 0H17.3798L7.88153 138.314H18.1882V50.199H23.7456V138.314H28.7979Z\" fill=\"black\"/>", "<path d=\"M28 137.021C28 182.16 21.0753 207 12.3441 207C6.5233 207 2.20789 195.782 0 173.346H2.30824C4.01434 184.564 7.22581 194.446 11.4409 194.446C16.3584 194.446 19.3692 181.626 19.3692 142.363C19.3692 100.161 15.8566 88.9432 11.3405 88.9432C9.03226 88.9432 6.62366 91.8813 4.71685 96.9561L1.50538 90.0116L2.60932 0H24.4875V41.1329H21.4767C21.4767 30.1819 20.7742 24.5729 19.3692 24.5729H6.32258L5.21864 86.2723C7.52688 81.7316 10.0358 79.3278 13.3477 79.3278C21.4767 79.3278 28 93.2168 28 137.021Z\" fill=\"black\"/>", "<path d=\"M16.1272 91.4344C23.1519 91.4344 28 111.219 28 144.905C28 180.73 22.5583 208 14.3463 208C5.63958 208 0 177.255 0 133.141C0 75.928 9.49823 10.6941 21.9647 0L22.4594 7.48586C13.6537 15.7738 8.40989 52.6684 7.71731 108.545C9.69611 95.9794 12.6643 91.4344 16.1272 91.4344ZM13.8516 104C11.576 104 9.39929 108.278 7.71731 116.833V146.242C7.71731 176.987 10.0919 195.434 14.2473 195.434C17.2155 195.434 19.4912 186.344 19.4912 148.915C19.4912 117.902 17.9081 104 13.8516 104Z\" fill=\"black\"/>", "<path d=\"M0 0H25V16.8545C14.17 104.07 13.4615 137.779 12.753 184.597C12.5506 195.031 12.1457 206 8.29959 206C4.95951 206 3.64372 197.706 3.64372 180.049C3.64372 133.499 12.8542 74.9091 21.4575 23.8104H5.87044C4.25101 23.8104 3.4413 29.161 3.4413 39.5948H0V0Z\" fill=\"black\"/>", "<path d=\"M14.598 0C23.1216 0 26.3547 18.9695 26.3547 50.7634C26.3547 74.2748 24.5912 82.2901 21.75 90.5725C26.1588 99.6565 29 123.702 29 149.351C29 186.221 23.2196 210 14.5 210C5.97635 210 0 186.756 0 149.084C0 122.634 2.93919 99.3893 7.25 90.5725C3.82095 81.4885 2.64527 67.3282 2.64527 49.4275C2.64527 18.1679 6.1723 0 14.598 0ZM14.598 10.9542C11.8547 10.9542 10.0912 16.8321 10.0912 48.6259C10.0912 80.687 11.8547 84.9618 14.598 84.9618C17.3412 84.9618 19.0068 80.9542 19.0068 49.1603C19.0068 16.5649 17.2432 10.9542 14.598 10.9542ZM14.402 96.1832C10.875 96.1832 8.42568 109.008 8.42568 152.023C8.42568 180.344 9.50338 197.443 14.598 197.443C19.3007 197.443 20.4764 182.748 20.4764 153.092C20.4764 107.672 17.7331 96.1832 14.402 96.1832Z\" fill=\"black\"/>", "<path d=\"M11.8728 122.715C4.84806 122.715 0 100.257 0 64.4319C0 27.0026 5.34276 0 13.7527 0C22.5583 0 28 29.6761 28 79.4036C28 137.686 20.5795 198.108 8.60777 208L8.21201 200.514C17.0177 185.275 19.4912 161.748 20.2827 105.604C18.3039 117.635 15.1378 122.715 11.8728 122.715ZM14.1484 107.208C16.2261 107.208 18.6007 102.663 20.2827 93.8406V61.491C20.2827 31.5476 17.8092 9.35733 13.7527 9.35733C10.6855 9.35733 8.50883 21.6555 8.50883 58.8175C8.50883 90.6324 10.0919 107.208 14.1484 107.208Z\" fill=\"black\"/>", "<path d=\"M9.87654 0C16.2963 0 18.6667 8.55813 18.6667 43.3256C18.6667 79.9651 16 92.8023 8.49383 92.8023C2.37037 92.8023 0.296296 84.5116 0.296296 48.1395C0.296296 11.7674 2.46914 0 9.87654 0ZM9.48148 9.09302C6.51852 9.09302 6.02469 18.7209 6.02469 50.8139C6.02469 73.5465 6.32099 83.4418 9.18518 83.4418C12.2469 83.4418 12.8395 73.0116 12.8395 43.3256C12.8395 19.7907 12.4444 9.09302 9.48148 9.09302ZM35.5555 1.06975H39.8025L4.14815 205.395H0L35.5555 1.06975ZM31.2099 114.198C37.6296 114.198 40 122.756 40 157.523C40 194.163 37.3333 207 29.8272 207C23.7037 207 21.6296 198.709 21.6296 162.337C21.6296 125.965 23.8025 114.198 31.2099 114.198ZM30.8148 123.291C27.8519 123.291 27.358 132.919 27.358 165.012C27.358 187.744 27.6543 197.64 30.5185 197.64C33.5802 197.64 34.1728 187.209 34.1728 157.523C34.1728 133.988 33.7778 123.291 30.8148 123.291Z\" fill=\"black\"/>"]
  const glyphs=slots.map((center,slot)=>shapes.map(([w,h],i)=>{
    if(slot===3 ? i!==10 : i===10 || (slot===0 && i!==1)) return null
    const glyph=document.createElementNS(digits.namespaceURI,'g')
    glyph.innerHTML=outlines[i]
    const attrs={transform:'translate('+(center-w/2)+' '+(210-h-baseline[i])+')',visibility:slot===3?'visible':'hidden'}
    for(const [key,value] of Object.entries(attrs)) glyph.setAttribute(key,value)
    digits.append(glyph)
    return glyph
  }))
  let previous
  function display(value) {
    if(previous===value) return
    const chars=String(value).padStart(3)
    const old=String(previous??'').padStart(3)
    if(mobile){
      // The visible wordmark changes width at 10% and 100%. Align the
      // actual outer edges of the outlines, not the unused leading slots.
      const first=chars.search(/\d/)
      const left=slots[first]-shapes[chars[first]][0]/2
      const right=slots[3]+shapes[10][0]/2
      digits.setAttribute('viewBox',[(left+right)/2-55,0,110,210].join(' '))
    }
    for(let i=0;i<3;i++){
      if(chars[i]===old[i])continue
      glyphs[i][old[i]]?.setAttribute('visibility','hidden')
      glyphs[i][chars[i]]?.setAttribute('visibility','visible')
    }
    previous=value
    overlay.setAttribute('aria-valuenow',value)
  }
  function rotate(){
    keepInside.unobserve(stage)
    mobile=portrait.matches
    stage=overlay.querySelector(mobile?'.compact':'.wide')
    prepareStage()
    const next=stage.querySelector('.intro-count')
    next.replaceChildren(...digits.children)
    digits=next
    const value=previous
    previous=undefined
    display(value)
    keepInside.observe(stage)
  }
  portrait.addEventListener('change',rotate)
  try {
    display(1)
    const visibleHero=mobile?'#hero .mobile-art img':'#hero > img,#hero .copy img'
    const images=[...stage.querySelectorAll('img'),...document.querySelectorAll(visibleHero)]
    const title=document.querySelector(mobile?'#hero .mobile-art image':'#hero h1 image')
    if(title?.href?.baseVal){
      const vector=new Image()
      vector.src=title.href.baseVal
      images.push(vector)
    }
    if(!mobile){
      for(const src of ['169-2952','169-2953']){
        const dot=new Image()
        dot.src='./src/fig/'+src+'.svg'
        images.push(dot)
      }
    }
    const unique=[...new Map(images.map(img=>[img.src,img])).values()]
    let ready=false
    const decoded=Promise.all(unique.map(async img=>{
      if(!img.complete)await new Promise(resolve=>{
        const settle=()=>{
          img.removeEventListener('load',settle)
          img.removeEventListener('error',settle)
          resolve()
        }
        img.addEventListener('load',settle)
        img.addEventListener('error',settle)
      })
      try{await img.decode()}catch{
        // A failed decode must not strand the page behind the cover.
        if(!img.naturalWidth)console.warn('Missing initial artwork',img.src)
      }
    })).then(()=>{ready=true})
    // Never skip a numeral on a dropped frame. Slow down near the end
    // if the artwork still needs decoding. Keep 100 visible for a beat.
    await new Promise(resolve=>{
      let start, last, progress=1
      function frame(now){
        start??=now
        const elapsed=Math.max(0,Math.min(32,now-(last??now)))
        last=now
        const rate=ready ? 1 : Math.min(1,(100-progress)/20)
        progress=Math.min(progress+elapsed*rate/20,ready?100:99)
        const next=Math.min(previous+1,Math.floor(progress))
        display(next)
        if(next===100 && now-start>=2000)resolve()
        else requestAnimationFrame(frame)
      }
      requestAnimationFrame(frame)
    })
    await decoded
    await new Promise(resolve=>setTimeout(resolve,90))
  } finally {
    portrait.removeEventListener('change',rotate)
    keepInside.disconnect()
    if (viewport) {
      viewport.removeEventListener('resize',constrain)
      viewport.removeEventListener('scroll',constrain)
    }
    overlay.remove()
    if(main) main.inert=false
  }
}
