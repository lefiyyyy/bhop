// On-screen touch controls: floating joystick (left), look area (right),
// jump button (hold = auto bhop) and utility buttons.
import { ICON } from './icons.js';

export class TouchControls {
  constructor(root, input, ui) {
    this.root = root;
    this.input = input;
    this.ui = ui;
    root.innerHTML = `
      <div class="zone-move"></div>
      <div class="zone-look"></div>
      <div class="stick"><i></i></div>
      <button class="tbtn jump">JUMP</button>
      <button class="tbtn act slash">SLASH</button>
      <button class="tbtn act stab">STAB</button>
      <button class="tbtn act spin">SPIN</button>
      <button class="tbtn small b-pause">${ICON.pause}</button>
      <button class="tbtn small b-restart">${ICON.refresh}</button>
      <button class="tbtn small b-cp">${ICON.flag}</button>
      <button class="tbtn small b-insp">${ICON.eye}</button>`;
    this.stick = root.querySelector('.stick');
    this.knob = root.querySelector('.stick i');
    this.moveId = null;
    this.lookId = null;
    this.jumpIds = new Set();
    const t = input.touch;
    const moveZone = root.querySelector('.zone-move');
    const lookZone = root.querySelector('.zone-look');
    const jump = root.querySelector('.jump');

    moveZone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.moveId = e.pointerId;
      this.origin = [e.clientX, e.clientY];
      this.stick.style.display = 'block';
      this.stick.style.left = e.clientX + 'px';
      this.stick.style.top = e.clientY + 'px';
      this.knob.style.transform = 'translate(-50%,-50%)';
      t.active = true;
      moveZone.setPointerCapture(e.pointerId);
    });
    moveZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.moveId) return;
      const dx = e.clientX - this.origin[0], dy = e.clientY - this.origin[1];
      const r = 55;
      const len = Math.hypot(dx, dy);
      const k = len > r ? r / len : 1;
      t.moveX = Math.max(-1, Math.min(1, dx / r));
      t.moveY = Math.max(-1, Math.min(1, dy / r));
      this.knob.style.transform = `translate(calc(-50% + ${dx * k}px), calc(-50% + ${dy * k}px))`;
    });
    const endMove = (e) => {
      if (e.pointerId !== this.moveId) return;
      this.moveId = null;
      t.moveX = 0; t.moveY = 0;
      this.stick.style.display = 'none';
    };
    moveZone.addEventListener('pointerup', endMove);
    moveZone.addEventListener('pointercancel', endMove);

    lookZone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.lookId = e.pointerId;
      this.last = [e.clientX, e.clientY];
      t.active = true;
      lookZone.setPointerCapture(e.pointerId);
    });
    lookZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.lookId) return;
      t.lookDX += (e.clientX - this.last[0]) * 4;
      t.lookDY += (e.clientY - this.last[1]) * 4;
      this.last = [e.clientX, e.clientY];
    });
    const endLook = (e) => { if (e.pointerId === this.lookId) this.lookId = null; };
    lookZone.addEventListener('pointerup', endLook);
    lookZone.addEventListener('pointercancel', endLook);

    jump.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.jumpIds.add(e.pointerId);
      t.jump = true; t.jumpPressed = true; t.active = true;
      jump.classList.add('on');
      // allow looking while holding jump: drag on the jump button also turns
      this.jumpLast = [e.clientX, e.clientY];
      jump.setPointerCapture(e.pointerId);
    });
    jump.addEventListener('pointermove', (e) => {
      if (!this.jumpIds.has(e.pointerId) || !this.jumpLast) return;
      t.lookDX += (e.clientX - this.jumpLast[0]) * 4;
      t.lookDY += (e.clientY - this.jumpLast[1]) * 4;
      this.jumpLast = [e.clientX, e.clientY];
    });
    const endJump = (e) => {
      this.jumpIds.delete(e.pointerId);
      if (this.jumpIds.size === 0) { t.jump = false; jump.classList.remove('on'); }
    };
    jump.addEventListener('pointerup', endJump);
    jump.addEventListener('pointercancel', endJump);

    const tap = (sel, fn) => root.querySelector(sel).addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); fn(); });
    tap('.slash', () => input.mousePressed.add(0));
    tap('.stab', () => input.mousePressed.add(2));
    tap('.spin', () => input.pressed.add('KeyQ'));
    root.querySelector('.b-pause').addEventListener('click', () => ui.pause());
    root.querySelector('.b-insp').addEventListener('click', () => { input.pressed.add('KeyF'); });
    root.querySelector('.b-cp').addEventListener('click', () => { input.pressed.add('KeyC'); });
    root.querySelector('.b-restart').addEventListener('click', () => { input.pressed.add('KeyR'); });
  }

  show(v) {
    this.root.classList.toggle('hidden', !v);
    document.body.classList.toggle('touch-mode', !!v);
    if (!v) this.reset();
  }

  reset() {
    const t = this.input.touch;
    t.moveX = 0; t.moveY = 0; t.jump = false;
    this.moveId = null; this.lookId = null; this.jumpIds.clear();
    this.stick.style.display = 'none';
  }
}
