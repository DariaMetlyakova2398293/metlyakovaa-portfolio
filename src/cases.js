import compact from './case-assets/compact/paths.js'
import details from './case-assets/details.js'
const films = new Map([[5, 'alfa-8-march'], [6, 'sber-incassator'], [14, 'blog']])
export const availableCases = Object.freeze([...details.keys()])
let active = false

// Templates stay inert. Only a selected or nearby print gets a live, decoded panel.
const templates = new Map()
const prepared = new Map()
const icon = new Image()
let iconReady
function trimCache(keep = []) {
  for (const id of prepared.keys()) {
    if (prepared.size <= 4) break
    if (!keep.includes(id)) prepared.delete(id)
  }
}
function structure(index) {
  if (templates.has(index)) return templates.get(index)
  const data = details[index]
  const template = document.createElement('template')
  template.innerHTML = '<article class="case-panel" tabindex="0">' +
    data.html.replace(/src="([^"]+)"/g, (_,src) => 'src="' + (compact[src] || src) + '"') + '</article>'
  const panel = template.content.firstElementChild
  const copy = document.createElement('div')
  copy.className = 'case-copy'
  const title = panel.querySelector('.case-heading')
  title.before(copy)
  copy.append(title,panel.querySelector('.case-body'))
  composeMedia(panel,index)
  const text = panel.querySelector('.case-text')
  element('h3',text,'case-hidden',data.title).id = 'case-title'
  element('p',text,'case-paragraph',data.body)
  for (const img of panel.querySelectorAll('img')) {
    img.loading = 'eager'
    img.decoding = 'async'
  }
  templates.set(index,panel)
  return panel
}

const original = Object.fromEntries(Object.entries(compact).map(([a,b])=>[b,a]))
function prepare(index, priority = 'low') {
  let slot = prepared.get(index)
  if (slot) {
    if (priority === 'high') for (const img of slot.images) img.fetchPriority = 'high'
    return slot
  }
  const panel = document.importNode(structure(index),true)
  if (!iconReady) {
    icon.src = './src/case-assets/samokot/close.svg'
    iconReady = icon.decode().catch(() => {})
  }
  const images = [...panel.querySelectorAll('img')]
  const video = panel.querySelector('video')
  if (video) {
    const poster = new Image()
    poster.src = './src/case-assets/' + films.get(index) + '.jpg'
    video.poster = poster.src
    images.push(poster)
  }
  slot = {panel,icon,images}
  prepared.set(index,slot)
  if (priority === 'high') trimCache([index])
  slot.ready = Promise.allSettled([iconReady,...images.map(async img => {
    img.fetchPriority = priority
    try { await img.decode() }
    catch {
      const fallback = original[img.getAttribute('src')]
      if (fallback && !img.naturalWidth) {
        img.src = fallback
        await img.decode()
      }
    }
  })]).then(()=>{slot.decoded = true})
  return slot
}

function watchGallery() {
  const gallery = document.getElementById('gallery')
  if (!gallery) return
  let nearby = false, queued = false, running = 0
  // Coalesce mutations within one frame. A moving camera must not keep
  // resetting a debounce timer and starve preparation of the next print.
  function schedule() {
    if (!nearby || active || queued || document.hidden) return
    queued = true
    requestAnimationFrame(next)
  }
  function next() {
    queued = false
    if (!nearby || active || document.hidden) return
    const buttons = [...gallery.querySelectorAll('button[data-case]')]
    const center = Math.max(0,buttons.findIndex(b=>b.hasAttribute('data-near')))
    const targets = [center,center+1,center-1,center+2,center+3,center-2,center-3]
      .map(i=>Number(buttons[i]?.dataset.case)).filter(i=>details[i]).slice(0,4)
    for (const id of targets) {
      if (running >= 2) break
      if (prepared.has(id)) continue
      running++
      prepare(id).ready.finally(()=>{
        running--
        schedule()
      })
    }
    trimCache(targets)
  }
  function release() {
    prepared.clear()
    templates.clear()
  }
  document.addEventListener('visibilitychange', () => document.hidden ? release() : schedule())
  const io = new IntersectionObserver(([entry])=>{
    nearby = entry.isIntersecting
    if (!nearby || document.hidden) release()
    else {
      for (const i of availableCases) structure(i)
      schedule()
    }
  },{rootMargin:'300% 0px'})
  io.observe(gallery)
  new MutationObserver(schedule).observe(gallery,{subtree:true,childList:true,attributes:true,attributeFilter:['data-near']})
  gallery.addEventListener('caseclosed',schedule,true)
  const warm = event => {
    const button = event.target.closest('button[data-case]')
    if (button && !active && !button.disabled) prepare(Number(button.dataset.case),'high')
  }
  for (const type of ['pointerdown','focusin']) gallery.addEventListener(type,warm)
}
const intro = document.querySelector('.intro-cover')
if (intro) {
  const wait = new MutationObserver(()=>{
    if (intro.isConnected) return
    wait.disconnect()
    watchGallery()
  })
  wait.observe(intro.parentNode,{childList:true})
} else queueMicrotask(watchGallery)

function element(tag, parent, className, content) {
  const item = document.createElement(tag)
  item.className = className
  if (content) item.textContent = content
  parent.append(item)
  return item
}

// x, y and width on a 300-unit mobile canvas. Height always comes
// from the original Figma mask, including for the three inline players.
const compositions = [
  [[0,0,247],[112,110,188],[0,246,238],[196,339,96],[4,123,110]],
  [[0,0,258],[58,137,242],[9,245,89]],
  [[0,0,216],[72,113,228],[0,233,208],[92,342,208],[7,448,163]],
  [[0,0,234],[76,126,224],[5,256,242],[194,363,94],[4,143,69],[232,21,65]],
  [[38,0,262],[0,229,85]],
  [[0,0,139],[151,31,149],[0,244,197],[207,278,91],[116,6,168]],
  [[0,0,194],[208,15,85],[199,134,101]],
  [[0,0,258],[70,148,230],[2,202,79]],
  [[0,0,217],[76,119,224],[6,178,74],[16,250,242]],
  [[107,0,193],[0,258,263],[4,60,98]],
  [[0,0,245],[65,141,235],[4,248,260]],
  [[0,0,278],[4,129,135],[146,98,154]],
  [[77,0,223],[0,291,233]],
  [[0,0,195],[83,168,217],[0,317,215],[64,421,236]],
  [[0,0,192],[83,353,217],[196,64,104]]
]
function composeMedia(panel, index) {
  const field = element('div', panel, 'case-composition')
  let bottom = 0
  panel.querySelectorAll('.case-media').forEach((box, i) => {
    const [x,y,width] = compositions[index][i]
    const [w,h] = box.style.getPropertyValue('--ratio').split('/').map(Number)
    box.style.setProperty('--mx', x / 3 + '%')
    box.style.setProperty('--my', y / 3 + '%')
    box.style.setProperty('--mw', width / 3 + '%')
    bottom = Math.max(bottom, y + width * h / w)
    field.append(box)
  })
  field.style.aspectRatio = '300 / ' + bottom
}

export function openCase(index, trigger) {
  const data = details[index]
  if (active || !data) return false
  active = true
  const origin = {x:scrollX,y:scrollY}
  // After a rotation the flight controller restores the camera using the
  // new section height. Its destination supersedes the old document offset.
  const invalidateOffset=()=>{origin.resized=true}
  window.addEventListener('resize',invalidateOffset,{once:true})
  origin.detach=()=>window.removeEventListener('resize',invalidateOffset)
  if (innerWidth > document.documentElement.clientWidth) document.documentElement.classList.add('case-gutter')
  document.documentElement.classList.add('case-open')

  const slot = prepare(index,'high')
  const show = () => {
    trigger?.removeAttribute('aria-busy')
    showCase(index,trigger,slot,origin)
  }
  if (slot.decoded) show()
  else {
    trigger?.setAttribute('aria-busy','true')
    slot.ready.then(show)
  }
  return true
}

function restoreOutline(event) {
  const button = event.currentTarget
  button.classList.remove('case-pointer-return')
  button.removeEventListener('blur', restoreOutline)
  button.removeEventListener('keydown', restoreOutline)
}

function showCase(index,trigger,{panel,icon},origin) {
  const data = details[index]
  const dialog = element('dialog', document.body, 'case-dialog')
  dialog.setAttribute('aria-labelledby', 'case-title')
  const close = element('button', dialog, 'case-dismiss')
  close.type = 'button'
  close.autofocus = true
  close.setAttribute('aria-label', 'Закрыть кейс')
  icon.alt = ''
  icon.className = 'case-icon'
  close.append(icon)
  dialog.append(panel)
  const player = panel.querySelector('video')
  if (player && films.has(index)) {
    player.preload = 'none'
    player.setAttribute('aria-label', data.title)
    installPlayer(player, films.get(index))
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const previews = installPreviews(dialog, panel, motion)
  let animation, closing = false
  function move(back) {
    if (motion.matches || !trigger?.isConnected || !dialog.animate) return
    const a = trigger.getBoundingClientRect()
    // If Escape interrupts entry, start from the current transform.
    const style = getComputedStyle(dialog)
    const from = back ? {transform:style.transform,opacity:style.opacity} : null
    animation?.cancel()
    const b = dialog.getBoundingClientRect()
    const x = a.left - b.left + (a.width - b.width) / 2
    const y = a.top - b.top + (a.height - b.height) / 2
    const small = { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + a.width/b.width + ',' + a.height/b.height + ')', opacity: .4 }
    const full = { transform: 'none', opacity: 1 }
    animation = dialog.animate(back ? [from, small] : [small, full], {
      duration: back ? 280 : 480, easing: back ? 'cubic-bezier(.25,.55,.3,1)' : 'cubic-bezier(.22,.75,.22,1)', fill: back ? 'both' : 'backwards'
    })
    return animation.finished.catch(() => {})
  }
  async function dismiss(event) {
    event.preventDefault()
    if (closing) return
    closing = true
    dialog.classList.add('case-closing')
    if (trigger && event.type === 'click' && event.detail > 0) {
      trigger.classList.add('case-pointer-return')
      trigger.addEventListener('blur', restoreOutline)
      trigger.addEventListener('keydown', restoreOutline)
    }
    previews.abort()
    player?.pause()
    const exit = move(true)
    if (exit) await exit
    dialog.close()
    // Native close events are queued. Unlock the gallery on the final frame.
    finish()
  }
  dialog.oncancel = close.onclick = dismiss
  dialog.onclose = finish
  function finish() {
    if (!dialog.isConnected) return
    dialog.onclose = dialog.oncancel = close.onclick = null
    animation?.cancel()
    player?.pause()
    previews.abort()
    dialog.remove()
    // Reuse the already-decoded panel without retaining the dialog, listeners,
    // a playing media pipeline or its buffered MP4 ranges in the warm cache.
    panel.remove()
    icon.remove()
    if (player) {
      const idle = document.createElement('video')
      idle.className = 'case-player'
      idle.preload = 'none'
      idle.playsInline = true
      idle.poster = player.poster
      const bar = player.parentElement.querySelector('.case-controls')
      for (const control of bar.children) control.onclick = control.oninput = null
      player.onplay = player.onpause = player.onvolumechange = player.onclick = null
      player.onloadedmetadata = player.ontimeupdate = null
      bar.remove()
      player.replaceWith(idle)
      if (player.hasAttribute('src')) {
        player.removeAttribute('src')
        player.load()
      }
    }
    document.documentElement.classList.remove('case-open','case-gutter')
    active = false
    trigger?.focus({preventScroll:true})
    origin.detach()
    if (!origin.resized && (scrollX!==origin.x || scrollY!==origin.y)) window.scrollTo({left:origin.x,top:origin.y,behavior:'instant'})
    trigger?.dispatchEvent(new Event('caseclosed'))
  }
  panel.scrollTop = 0
  dialog.showModal()
  panel.scrollTop = 0
  move(false)
  return true
}

// Keep the source in place as the pointer target. A sibling of the scrolling
// article can extend beyond the panel without changing its layout or scroll area.
function installPreviews(dialog, panel, motion) {
  const events = new AbortController()
  const listen = (node, type, fn) => node.addEventListener(type, fn, {signal:events.signal})
  let current
  function hide() {
    if (!current) return
    const {clone, box, start} = current
    current = null
    box.setAttribute('aria-expanded', 'false')
    clone.style.pointerEvents = 'none'
    if (motion.matches) return clone.remove()
    const style = getComputedStyle(clone)
    clone.animate([{transform:style.transform, opacity:style.opacity}, start],
      {duration:180, easing:'ease-out'}).finished.then(()=>clone.remove(),()=>clone.remove())
  }
  function show(box, img, pinned) {
    if (current?.box === box || !img.naturalWidth) return
    hide()
    const frame = box.getBoundingClientRect()
    const root = dialog.getBoundingClientRect()
    const scale = Math.min(1.16, (innerWidth - 16) / frame.width, (innerHeight - 16) / frame.height)
    const width = frame.width * scale
    const height = frame.height * scale
    const x = frame.left + frame.width / 2
    const y = frame.top + frame.height / 2
    const left = Math.max(8, Math.min(innerWidth - width - 8, x - width / 2))
    const top = Math.max(8, Math.min(innerHeight - height - 8, y - height / 2))
    // Scale the complete Figma layer, including its clip, crop offsets and border.
    const clone = element('div', dialog, 'case-box case-preview')
    clone.setAttribute('aria-hidden','true')
    clone.append(box.firstElementChild.cloneNode(true))
    Object.assign(clone.style, {left:left-root.left+(width-frame.width)/2+'px',
      top:top-root.top+(height-frame.height)/2+'px', width:frame.width+'px',
      height:frame.height+'px', transform:'scale('+scale+')', pointerEvents:pinned?'auto':'none'})
    const start = {transform:'translate('+(x-left-width/2)+'px,'+(y-top-height/2)+'px)', opacity:0}
    current = {box,clone,start,pinned}
    box.setAttribute('aria-expanded','true')
    if (!motion.matches) clone.animate([start,{transform:clone.style.transform,opacity:1}],{duration:230,easing:'ease-out'})
  }
  listen(dialog,'keydown', e => {
    dialog.classList.add('case-keyboard')
    if (e.key==='Escape' && current?.pinned) {
      e.preventDefault()
      hide()
    }
  })
  listen(dialog,'pointerdown', e => {
    dialog.classList.remove('case-keyboard')
    if (current && !current.box.contains(e.target) && e.target!==current.clone) hide()
  })
  listen(dialog,'click', e => { if (e.target===current?.clone) hide() })
  listen(panel,'scroll',hide)
  listen(window,'resize',hide)
  for (const [i,box] of [...panel.querySelectorAll('.case-media:not(.case-video)')].entries()) {
    const img = box.querySelector('img:not([src$=".svg"])')
    if (!img) continue
    box.removeAttribute('aria-hidden')
    box.setAttribute('role','button')
    box.setAttribute('aria-label','Увеличить изображение '+(i+1))
    box.setAttribute('aria-expanded','false')
    box.tabIndex = 0
    listen(box,'pointerenter',e=>{
      if (e.pointerType==='mouse' && !current?.pinned) show(box,img,false)
    })
    listen(box,'pointerleave',()=>{ if (current?.box===box && !current.pinned) hide() })
    listen(box,'blur',()=>{ if (current?.box===box) hide() })
    listen(box,'click',e=>{
      if (e.pointerType==='mouse' && e.detail) return
      if (current?.box===box) hide()
      else show(box,img,true)
    })
    listen(box,'keydown',e=>{
      if (e.key===' ' || e.key==='Enter') {
        e.preventDefault()
        box.click()
      }
    })
  }
  return events
}

// Keep playback inside the card on browsers that ignore controlsList.
function installPlayer(video, film) {
  video.controls = false
  video.playsInline = true
  video.disablePictureInPicture = true
  const bar = element('div', video.parentElement, 'case-controls')
  const play = element('button', bar, 'case-play')
  const seek = element('input', bar, 'case-seek')
  const audio = element('button', bar, 'case-sound')
  play.type = audio.type = 'button'
  seek.type = 'range'
  seek.setAttribute('aria-label','Перемотка')
  seek.min = seek.value = '0'
  seek.step = '0.1'
  seek.disabled = true
  function state() {
    play.setAttribute('aria-label',video.paused ? 'Воспроизвести' : 'Пауза')
    audio.setAttribute('aria-label',video.muted ? 'Включить звук' : 'Выключить звук')
    play.classList.toggle('playing',!video.paused)
    audio.classList.toggle('muted',video.muted)
  }
  function toggle() {
    if (!video.hasAttribute('src')) video.src = './media/' + film + '.mp4'
    if (video.paused) video.play().catch(state)
    else video.pause()
  }
  play.onclick = video.onclick = toggle
  audio.onclick = () => { video.muted = !video.muted }
  video.onplay = video.onpause = video.onvolumechange = state
  video.onloadedmetadata = () => {
    seek.max = video.duration
    seek.disabled = false
  }
  video.ontimeupdate = () => { seek.value = video.currentTime }
  seek.oninput = () => { video.currentTime = seek.valueAsNumber }
  state()
}
