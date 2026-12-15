// Keyboard, on-screen buttons (move pad, look, zoom, jump, run, fly up/down), touch drag to look,
// and gamepad, all turned into one simple input state.
export function makeInput(canvas, ui) {
  const keys = new Set()
  const state = {move: [0, 0], look: [0, 0], act: false, jump: false, run: false, zoom: 0, up: 0, stick: [0, 0], runToggle: false}
  const pointers = new Map()
  const holds = new Set() // on-screen buttons being held down
  let stick = null, lastPoll = performance.now()
  const presses = []
  const press = name => presses.push(name)

  addEventListener('keydown', e => {
    if (e.target.closest?.('input, textarea, select')) return
    const k = e.key.toLowerCase()
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault()
    if (!keys.has(k)) {
      if (k === 'e' || k === 'enter') press('act')
      if (k === ' ') press('jump')
      if (k === '=' || k === '+') state.zoom -= 1
      if (k === '-') state.zoom += 1
      for (const [key, name] of [['m', 'map'], ['b', 'build'], ['p', 'photo'], ['f', 'drone'], ['r', 'rover'], ['escape', 'menu']]) if (k === key) press(name)
    }
    keys.add(k)
  })
  addEventListener('keyup', e => keys.delete(e.key.toLowerCase()))
  // never leave a key or button stuck down when the window loses focus
  const releaseAll = () => { keys.clear(); holds.clear(); endStick() }
  addEventListener('blur', releaseAll)
  document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAll() })

  // drag on the picture to look around
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, {x: e.clientX, y: e.clientY})
  })
  canvas.addEventListener('pointermove', e => {
    const p = pointers.get(e.pointerId)
    if (!p) return
    if (pointers.size === 2) {
      // two fingers: pinch to zoom
      const [a, b] = [...pointers.values()]
      const before = Math.hypot(a.x - b.x, a.y - b.y)
      p.x = e.clientX
      p.y = e.clientY
      const after = Math.hypot(a.x - b.x, a.y - b.y)
      state.zoom += (before - after) * 0.03
      return
    }
    state.look[0] += (e.clientX - p.x) * 0.006
    state.look[1] += (e.clientY - p.y) * 0.004
    p.x = e.clientX
    p.y = e.clientY
  })
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, e => pointers.delete(e.pointerId))
  canvas.addEventListener('wheel', e => { state.zoom += Math.sign(e.deltaY); e.preventDefault() }, {passive: false})

  // The move pad: press an arrow (mouse or finger) or drag across it like a joystick.
  const pad = ui.querySelector('[data-stick]')
  const knob = pad?.querySelector('span')
  if (pad) {
    pad.addEventListener('pointerdown', e => {
      e.preventDefault()
      pad.setPointerCapture(e.pointerId)
      const r = pad.getBoundingClientRect()
      stick = {id: e.pointerId, cx: r.left + r.width / 2, cy: r.top + r.height / 2, r: r.width / 2}
      moveStick(e)
    })
    pad.addEventListener('pointermove', e => { if (stick?.id === e.pointerId) moveStick(e) })
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(type, endStick)
  }
  function moveStick(e) {
    let dx = (e.clientX - stick.cx) / stick.r, dy = (e.clientY - stick.cy) / stick.r
    const len = Math.hypot(dx, dy)
    if (len < 0.12) { dx = dy = 0 } else {
      // pressing near an arrow means full speed; small drags walk slowly
      const speed = Math.min(1, len * 1.5)
      dx = dx / len * speed
      dy = dy / len * speed
    }
    state.stick = [dx, -dy]
    if (knob) knob.style.transform = `translate(${dx * 30}px, ${dy * 30}px)`
    pad.classList.toggle('on', !!(dx || dy))
  }
  function endStick() {
    stick = null
    state.stick = [0, 0]
    if (knob) knob.style.transform = ''
    pad?.classList.remove('on')
  }

  // Buttons: [data-press="act|jump|run|map|..."] fire once; [data-hold="lookLeft|lookRight|up|down"]
  // work while held. Use and Jump are both: they fire and also report being held.
  ui.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-press], [data-hold]')
    if (!b || b.disabled) return
    e.preventDefault()
    if (b.dataset.press) {
      const name = b.dataset.press
      if (name === 'run') { state.runToggle = !state.runToggle; b.setAttribute('aria-pressed', String(state.runToggle)) }
      else if (name === 'zoomIn') state.zoom -= 2
      else if (name === 'zoomOut') state.zoom += 2
      else press(name)
      if (name === 'act' || name === 'jump') holds.add(name)
    }
    if (b.dataset.hold) holds.add(b.dataset.hold)
    b.classList.add('down')
    b.setPointerCapture?.(e.pointerId)
  })
  const release = e => {
    const b = e.target.closest?.('[data-press], [data-hold]')
    b?.classList.remove('down')
    if (b?.dataset.hold) holds.delete(b.dataset.hold)
    if (b?.dataset.press) holds.delete(b.dataset.press)
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) ui.addEventListener(type, release)
  // a long press must not open the phone's copy/share menu
  ui.addEventListener('contextmenu', e => { if (e.target.closest('.cx-controls')) e.preventDefault() })

  return {
    state,
    keys,
    holds,
    take() { const list = presses.splice(0); return list },
    poll() {
      const now = performance.now(), dt = Math.min(0.1, (now - lastPoll) / 1000)
      lastPoll = now
      const k = name => keys.has(name)
      let x = (k('d') || k('arrowright') ? 1 : 0) - (k('a') || k('arrowleft') ? 1 : 0)
      let y = (k('w') || k('arrowup') ? 1 : 0) - (k('s') || k('arrowdown') ? 1 : 0)
      if (state.stick[0] || state.stick[1]) [x, y] = state.stick
      state.run = k('shift') || state.runToggle
      state.act = k('e') || k('enter') || holds.has('act')
      state.jump = k(' ') || holds.has('jump')
      state.up = (k(' ') || holds.has('up') ? 1 : 0) - (k('shift') || k('c') || holds.has('down') ? 1 : 0)
      // look left / right with the on-screen buttons or J and L
      const turn = (holds.has('lookRight') || k('l') ? 1 : 0) - (holds.has('lookLeft') || k('j') ? 1 : 0)
      if (turn) state.look[0] += turn * 2.2 * dt
      // gamepad
      const gp = navigator.getGamepads?.().find(g => g)
      if (gp) {
        const dead = v => (Math.abs(v) < 0.18 ? 0 : v)
        if (dead(gp.axes[0]) || dead(gp.axes[1])) { x = dead(gp.axes[0]); y = -dead(gp.axes[1]) }
        state.look[0] += dead(gp.axes[2] ?? 0) * 0.05
        state.look[1] += dead(gp.axes[3] ?? 0) * 0.03
        if (gp.buttons[0]?.pressed) state.act = true
        if (gp.buttons[1]?.pressed) state.jump = true
        if (gp.buttons[0]?.pressed && !state.gpA) press('act')
        if (gp.buttons[1]?.pressed && !state.gpB) press('jump')
        if (gp.buttons[3]?.pressed && !state.gpY) press('map')
        if (gp.buttons[2]?.pressed && !state.gpX) press('drone')
        state.gpA = gp.buttons[0]?.pressed; state.gpB = gp.buttons[1]?.pressed
        state.gpX = gp.buttons[2]?.pressed; state.gpY = gp.buttons[3]?.pressed
      }
      state.move = [x, y]
      const look = state.look.slice()
      state.look[0] = state.look[1] = 0
      const zoom = state.zoom
      state.zoom = 0
      return {...state, look, zoom}
    },
  }
}
