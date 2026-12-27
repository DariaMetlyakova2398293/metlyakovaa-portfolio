import details from './case-assets/details.js'
const films = new Map([[5, 'alfa-8-march'], [6, 'sber-incassator'], [14, 'blog']])
export const availableCases = Object.freeze([...details.keys()])
let active = false

function element(tag, parent, className, content) {
  const item = document.createElement(tag)
  item.className = className
  if (content) item.textContent = content
  parent.append(item)
  return item
}

export function openCase(index, trigger) {
  const data = details[index]
  if (active || !data) return false
  active = true

  const dialog = element('dialog', document.body, 'case-dialog')
  dialog.setAttribute('aria-labelledby', 'case-title')
  const close = element('button', dialog, 'case-dismiss')
  close.type = 'button'
  close.autofocus = true
  close.setAttribute('aria-label', 'Закрыть кейс')
  const icon = element('img', close, 'case-icon')
  icon.alt = ''
  icon.src = './src/case-assets/samokot/close.svg'
  const panel = element('article', dialog, 'case-panel')
  panel.tabIndex = 0
  panel.innerHTML = data.html
  const text = panel.querySelector('.case-text')
  element('h3', text, 'case-hidden', data.title).id = 'case-title'
  element('p', text, 'case-paragraph', data.body)
  const player = panel.querySelector('video')
  if (player && films.has(index)) {
    player.src = './media/' + films.get(index) + '.mp4'
    player.setAttribute('aria-label', data.title)
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let animation, closing = false
  function move(back) {
    if (motion.matches || !trigger?.isConnected || !dialog.animate) return
    const a = trigger.getBoundingClientRect()
    animation?.cancel()
    const b = dialog.getBoundingClientRect()
    const x = a.left - b.left + (a.width - b.width) / 2
    const y = a.top - b.top + (a.height - b.height) / 2
    const small = { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + a.width/b.width + ',' + a.height/b.height + ')', opacity: .4 }
    const full = { transform: 'none', opacity: 1 }
    animation = dialog.animate(back ? [full, small] : [small, full], {
      duration: back ? 340 : 480, easing: 'cubic-bezier(.22,.75,.22,1)', fill: 'backwards'
    })
    return animation.finished.catch(() => {})
  }
  async function dismiss(event) {
    event.preventDefault()
    if (closing) return
    closing = true
    player?.pause()
    await move(true)
    dialog.close()
  }
  dialog.oncancel = close.onclick = dismiss
  dialog.onclose = () => {
    player?.pause()
    dialog.remove()
    document.documentElement.classList.remove('case-open')
    active = false
    trigger?.focus({preventScroll:true})
  }
  document.documentElement.classList.add('case-open')
  dialog.showModal()
  move(false)
  return true
}
