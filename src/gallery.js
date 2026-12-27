import {desktop,mobile} from './gallery-assets/frames.js';

export function mountGallery(openCase, availableCases) {
  const section = document.getElementById('gallery');
  if (!section) return;
  const compact = matchMedia('(max-width: 639px)');
  let dispose;
  function paint() {
    dispose?.();
    section.style.aspectRatio = compact.matches ? '320 / 543' : '1200 / 1173';
    section.setAttribute('aria-label','Кейсы');
    section.innerHTML = compact.matches ? mobile : desktop;
    dispose = bindField(section, openCase, availableCases);
  }
  paint();
  compact.addEventListener('change', paint);
  return () => {
    compact.removeEventListener('change', paint);
    dispose?.();
  };
}

function bindField(section, openCase, availableCases) {
  const field = section?.querySelector('[data-gallery-field]');
  if (!field) return;
  const cards = [...field.querySelectorAll('button[data-case]')];
  for (const card of cards) {
    const index = Number(card.dataset.case);
    card.disabled = !Number.isInteger(index) || index < 0 || index >= 15 ||
      (availableCases != null && !availableCases.includes(index));
    card.setAttribute('aria-haspopup', 'dialog');
  }
  const enabled = cards.filter(card => !card.disabled);
  if (!enabled.length) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const on = (el, type, fn) => el.addEventListener(type, fn, {signal: events.signal});
  let x = 0, y = 0, zoom = 1;
  let targetX = 0, targetY = 0, targetZoom = 1;
  let frame = 0, last = 0, drag = null, suppressClick = false, visible = true;
  const clamp = (n, limit) => Math.min(limit, Math.max(-limit, n));
  const bounds = () => {
    targetX = clamp(targetX, field.clientWidth * .4);
    targetY = clamp(targetY, field.clientHeight * .4);
  };

  function draw() {
    field.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + zoom + ')';
  }
  function tick(now) {
    frame = 0;
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    const speed = reduced.matches ? 1 : 1 - Math.exp(-dt / (drag ? 42 : 125));
    x += (targetX - x) * speed;
    y += (targetY - y) * speed;
    zoom += (targetZoom - zoom) * speed;
    if (Math.abs(targetX - x) + Math.abs(targetY - y) + 1000 * Math.abs(targetZoom - zoom) < .1) {
      x = targetX;
      y = targetY;
      zoom = targetZoom;
      last = 0;
    } else schedule();
    draw();
  }
  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(tick);
  }
  function freeze() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    targetX = x;
    targetY = y;
    targetZoom = zoom;
  }
  function reset() {
    targetX = targetY = 0;
    targetZoom = 1;
    schedule();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else {
      cancelAnimationFrame(frame);
      frame = last = 0;
    }
  });
  observer.observe(field);
  const resize = new ResizeObserver(() => {
    bounds();
    schedule();
  });
  resize.observe(field);
  on(reduced, 'change', reset);

  on(section, 'pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    suppressClick = false;
    drag = {
      id: e.pointerId, startX: e.clientX, startY: e.clientY,
      originX: x, originY: y, time: e.timeStamp,
      prevX: e.clientX, prevY: e.clientY, vx: 0, vy: 0
    };
  });
  on(section, 'pointermove', e => {
    if (!drag) {
      if (e.pointerType !== 'mouse' || reduced.matches || e.buttons) return;
      const rect = section.getBoundingClientRect();
      targetX = (.5 - (e.clientX - rect.left) / rect.width) * rect.width * .12;
      targetY = (.5 - (e.clientY - rect.top) / rect.height) * rect.height * .12;
      targetZoom = 1.045;
      schedule();
      return;
    }
    if (e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.startX, dy = e.clientY - drag.startY;
    if (!drag.active) {
      if (Math.hypot(dx, dy) < 8) return;
      if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx)) {
        drag = null;
        return;
      }
      drag.active = suppressClick = true;
      section.setPointerCapture(e.pointerId);
      section.classList.add('gallery-dragging');
    }
    const dt = Math.max(8, e.timeStamp - drag.time);
    drag.vx = (e.clientX - drag.prevX) / dt;
    drag.vy = (e.clientY - drag.prevY) / dt;
    drag.prevX = e.clientX;
    drag.prevY = e.clientY;
    drag.time = e.timeStamp;
    targetX = drag.originX + dx;
    targetY = drag.originY + dy;
    targetZoom = reduced.matches ? 1 : .9;
    bounds();
    schedule();
  });
  function finish(e) {
    if (e.pointerId !== drag?.id) return;
    if (drag.active) {
      if (e.type === 'pointerup' && e.timeStamp - drag.time < 80 && !reduced.matches) {
        targetX += clamp(drag.vx, 2) * 125;
        targetY += clamp(drag.vy, 2) * 125;
      }
      targetZoom = 1;
      bounds();
      section.classList.remove('gallery-dragging');
      schedule();
    }
    drag = null;
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) on(section, name, finish);
  on(section, 'pointerleave', e => {
    if (drag && !drag.active && drag.id === e.pointerId) drag = null;
  });
  on(field, 'click', e => {
    const card = e.target.closest('button[data-case]');
    if (!enabled.includes(card) || (suppressClick && e.detail)) return;
    freeze();
    openCase(Number(card.dataset.case), card);
  });
  on(field, 'focusin', e => {
    if (!enabled.includes(e.target) || !e.target.matches(':focus-visible')) return;
    const outer = section.getBoundingClientRect();
    const card = e.target.getBoundingClientRect();
    if (card.left >= outer.left && card.right <= outer.right &&
        card.top >= outer.top && card.bottom <= outer.bottom) return;
    targetX = x + (outer.left + outer.right - card.left - card.right) / 2;
    targetY = y + (outer.top + outer.bottom - card.top - card.bottom) / 2;
    bounds();
    schedule();
  });
  on(field, 'keydown', e => {
    if (e.key === 'Escape') return reset();
    const step = {ArrowLeft:-1, ArrowUp:-1, ArrowRight:1, ArrowDown:1}[e.key];
    if (!step || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    enabled[(enabled.indexOf(e.target) + step + enabled.length) % enabled.length].focus({preventScroll:true});
  });
  return () => {
    freeze();
    events.abort();
    observer.disconnect();
    resize.disconnect();
    section.classList.remove('gallery-dragging');
    field.style.removeProperty('transform');
  };
}
