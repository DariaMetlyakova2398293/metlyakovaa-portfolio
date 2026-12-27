// Pointer capture stays on the selected layer, even outside the frame.
const selector = '.intro-stage .fig-ELLIPSE, #hero .dots i, #hero .fig-ELLIPSE, #blog .sec-orb, #contacts .sec-orb'
const active = new Map()
const clamp = (x,end) => Math.max(0, Math.min(x,end))
let order = 10
document.addEventListener('pointerdown', e => {
  const orb = e.target.closest(selector)
  if (!orb || e.button !== 0 || orb.hasAttribute('data-held')) return
  const area = orb.closest('section,.intro-cover')
  const box = orb.getBoundingClientRect()
  const svg = orb.ownerSVGElement
  if (svg) svg.append(orb)
  else orb.style.zIndex = ++order
  orb.dataset.held = ''
  orb.setPointerCapture(e.pointerId)
  active.set(e.pointerId, {orb,area,svg,dx:e.clientX-box.left,dy:e.clientY-box.top})
  e.preventDefault()
})
document.addEventListener('pointermove', e => {
  const drag = active.get(e.pointerId)
  if (!drag) return
  const {orb,area,svg,dx,dy} = drag
  const bounds = area.getBoundingClientRect()
  const box = orb.getBoundingClientRect()
  const x = clamp(e.clientX-dx-bounds.left,bounds.width-box.width)
  const y = clamp(e.clientY-dy-bounds.top,bounds.height-box.height)
  if (svg) {
    const scale = svg.getScreenCTM()
    orb.setAttribute('x',orb.x.baseVal.value+(bounds.left+x-box.left)/scale.a)
    orb.setAttribute('y',orb.y.baseVal.value+(bounds.top+y-box.top)/scale.d)
  } else {
    const frame = orb.offsetParent.getBoundingClientRect()
    orb.style.left = 100*(bounds.left+x-frame.left)/frame.width+'%'
    orb.style.top = 100*(bounds.top+y-frame.top)/frame.height+'%'
  }
})
function release(e) {
  const drag = active.get(e.pointerId)
  if (!drag) return
  delete drag.orb.dataset.held
  active.delete(e.pointerId)
}
for (const name of ['pointerup','pointercancel','lostpointercapture']) document.addEventListener(name, release)
