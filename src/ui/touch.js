// On-screen touch controls built on raw multi-touch tracking.
// Every finger gets a role when it touches down (stick / look / jump / button)
// and keeps it until it lifts, wherever it slides — so a stick can never get
// stuck when another finger taps jump, and jump can be dragged to steer.
import { ICON } from './icons.js';

const LOOK_GAIN = 1.8; // look units per CSS pixel (≈0.45° per px at default sensitivity)

export class TouchControls {
  constructor(root, input, ui) {
    this.root = root;
    this.input = input;
    this.ui = ui;
    root.innerHTML = `
      <div class="zone-move"></div>
      <div class="zone-look"></div>
      <div class="stick"><i></i></div>
      <button class="tbtn jump" data-role="jump">JUMP</button>
      <button class="tbtn act slash" data-role="slash">SLASH</button>
      <button class="tbtn act stab" data-role="stab">STAB</button>
      <button class="tbtn act spin" data-role="spin">SPIN</button>
      <button class="tbtn small b-pause" data-role="pause">${ICON.pause}</button>
      <button class="tbtn small b-restart" data-role="restart">${ICON.refresh}</button>
      <button class="tbtn small b-cp" data-role="cp">${ICON.flag}</button>
      <button class="tbtn small b-insp" data-role="inspect">${ICON.eye}</button>`;
    this.stick = root.querySelector('.stick');
    this.knob = root.querySelector('.stick i');
    this.jumpBtn = root.querySelector('.jump');
    this.fingers = new Map(); // touch identifier -> { role, x, y, ox, oy, el }

    const opts = { passive: false };
    root.addEventListener('touchstart', (e) => this.onStart(e), opts);
    root.addEventListener('touchmove', (e) => this.onMove(e), opts);
    root.addEventListener('touchend', (e) => this.onEnd(e), opts);
    root.addEventListener('touchcancel', (e) => this.onEnd(e), opts);
    // mouse fallback (devices without touch events, devtools)
    root.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') this.onStart(this.fakeTouch(e)); });
    window.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && this.fingers.has('m')) this.onMove(this.fakeTouch(e)); });
    window.addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse' && this.fingers.has('m')) this.onEnd(this.fakeTouch(e)); });
    window.addEventListener('blur', () => this.reset());
  }

  fakeTouch(e) {
    return { preventDefault() {}, changedTouches: [{ identifier: 'm', clientX: e.clientX, clientY: e.clientY, target: e.target }] };
  }

  roleFor(target) {
    const btn = target.closest && target.closest('[data-role]');
    if (btn) return { role: btn.dataset.role, el: btn };
    if (target.closest && target.closest('.zone-move')) return { role: 'move' };
    return { role: 'look' };
  }

  onStart(e) {
    e.preventDefault();
    const t = this.input.touch;
    t.active = true;
    for (const tc of e.changedTouches) {
      const { role, el } = this.roleFor(tc.target);
      const f = { role, el, x: tc.clientX, y: tc.clientY, ox: tc.clientX, oy: tc.clientY };
      this.fingers.set(tc.identifier, f);
      if (el) el.classList.add('on');
      switch (role) {
        case 'move':
          this.stick.style.display = 'block';
          this.stick.style.left = tc.clientX + 'px';
          this.stick.style.top = tc.clientY + 'px';
          this.knob.style.transform = 'translate(-50%,-50%)';
          break;
        case 'jump': t.jump = true; t.jumpPressed = true; break;
        case 'slash': this.input.mousePressed.add(0); break;
        case 'stab': this.input.mousePressed.add(2); break;
        case 'spin': this.input.pressed.add('KeyQ'); break;
        case 'inspect': this.input.pressed.add('KeyF'); break;
        case 'cp': this.input.pressed.add('KeyC'); break;
        case 'restart': this.input.pressed.add('KeyR'); break;
        case 'pause': this.ui.pause(); break;
        default: break;
      }
    }
  }

  onMove(e) {
    e.preventDefault();
    const t = this.input.touch;
    for (const tc of e.changedTouches) {
      const f = this.fingers.get(tc.identifier);
      if (!f) continue;
      const dx = tc.clientX - f.x, dy = tc.clientY - f.y;
      f.x = tc.clientX; f.y = tc.clientY;
      if (f.role === 'move') {
        const r = 52;
        let mx = tc.clientX - f.ox, my = tc.clientY - f.oy;
        const len = Math.hypot(mx, my);
        // floating stick: drag the base along when the thumb goes past the rim
        if (len > r * 1.6) {
          const k = (len - r * 1.6) / len;
          f.ox += mx * k; f.oy += my * k;
          this.stick.style.left = f.ox + 'px';
          this.stick.style.top = f.oy + 'px';
          mx = tc.clientX - f.ox; my = tc.clientY - f.oy;
        }
        const l2 = Math.hypot(mx, my);
        const dead = 8;
        const mag = l2 < dead ? 0 : Math.min(1, (l2 - dead) / (r - dead));
        t.moveX = l2 > 0 ? (mx / l2) * mag : 0;
        t.moveY = l2 > 0 ? (my / l2) * mag : 0;
        const kk = Math.min(1, r / Math.max(l2, 1));
        this.knob.style.transform = `translate(calc(-50% + ${mx * kk}px), calc(-50% + ${my * kk}px))`;
      } else if (f.role === 'look' || f.role === 'jump') {
        t.lookDX += dx * LOOK_GAIN;
        t.lookDY += dy * LOOK_GAIN;
      }
    }
  }

  onEnd(e) {
    e.preventDefault();
    const t = this.input.touch;
    for (const tc of e.changedTouches) {
      const f = this.fingers.get(tc.identifier);
      if (!f) continue;
      this.fingers.delete(tc.identifier);
      if (f.el) f.el.classList.remove('on');
      if (f.role === 'move') {
        t.moveX = 0; t.moveY = 0;
        this.stick.style.display = 'none';
      } else if (f.role === 'jump') {
        if (![...this.fingers.values()].some(x => x.role === 'jump')) t.jump = false;
      }
    }
  }

  show(v) {
    this.root.classList.toggle('hidden', !v);
    document.body.classList.toggle('touch-mode', !!v);
    if (!v) this.reset();
  }

  reset() {
    const t = this.input.touch;
    t.moveX = 0; t.moveY = 0; t.jump = false;
    this.fingers.clear();
    this.stick.style.display = 'none';
    this.root.querySelectorAll('.on').forEach(el => el.classList.remove('on'));
  }
}
