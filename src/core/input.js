// Keyboard / mouse / touch input. Uses KeyboardEvent.code so movement keys follow
// the physical WASD position on every layout (ZQSD on AZERTY automatically).

const PREVENT = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'Backspace']);

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressed = new Set();   // pressed this frame (edge)
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.mouseButtons = 0;
    this.mousePressed = new Set();
    this.locked = false;
    this.enabled = true;
    this.lockListeners = new Set();
    this.keyLabels = { KeyW: 'W', KeyA: 'A', KeyS: 'S', KeyD: 'D' };
    this.lastLockExit = 0;
    this.wantLock = false;

    // touch state
    this.touch = { active: false, moveX: 0, moveY: 0, lookDX: 0, lookDY: 0, jump: false, jumpPressed: false };

    window.addEventListener('keydown', (e) => {
      if (PREVENT.has(e.code)) e.preventDefault();
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
    }, { capture: true });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    }, { capture: true });
    window.addEventListener('blur', () => { this.keys.clear(); this.mouseButtons = 0; });

    window.addEventListener('mousemove', (e) => {
      if (!this.locked) return;
      // guard against the occasional huge spike some browsers emit on lock
      if (Math.abs(e.movementX) > 600 || Math.abs(e.movementY) > 600) return;
      this.mouseDX += e.movementX;
      this.mouseDY += e.movementY;
    });
    window.addEventListener('mousedown', (e) => {
      if (!this.locked) return;
      this.mouseButtons |= (1 << e.button);
      this.mousePressed.add(e.button);
    });
    window.addEventListener('mouseup', (e) => {
      this.mouseButtons &= ~(1 << e.button);
    });
    this.wheelJumpTicks = 0;
    window.addEventListener('wheel', (e) => {
      if (this.locked || e.target === canvas) e.preventDefault();
      // scroll-wheel jump, a classic bhop bind
      if (this.locked && Math.abs(e.deltaY) > 0) this.wheelJumpTicks = 3;
    }, { passive: false });
    document.addEventListener('contextmenu', (e) => e.preventDefault());

    document.addEventListener('pointerlockchange', () => {
      const was = this.locked;
      this.locked = document.pointerLockElement === this.canvas;
      if (was && !this.locked) this.lastLockExit = performance.now();
      this.lockListeners.forEach(fn => fn(this.locked));
    });
    document.addEventListener('pointerlockerror', () => {
      if (this._lockRefused()) return;
      this.lockListeners.forEach(fn => fn(false, true));
    });

    this._detectLayout();
  }

  async _detectLayout() {
    try {
      if (navigator.keyboard && navigator.keyboard.getLayoutMap) {
        const map = await navigator.keyboard.getLayoutMap();
        for (const code of ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyR', 'KeyF', 'KeyC']) {
          const k = map.get(code);
          if (k) this.keyLabels[code] = k.toUpperCase();
        }
      } else {
        const lang = (navigator.language || '').toLowerCase();
        if (lang.startsWith('fr') || lang.startsWith('be')) {
          this.keyLabels = { KeyW: 'Z', KeyA: 'Q', KeyS: 'S', KeyD: 'D', KeyR: 'R', KeyF: 'F', KeyC: 'C' };
        }
      }
    } catch (e) { /* ignore */ }
    if (!this.keyLabels.KeyR) this.keyLabels.KeyR = 'R';
    if (!this.keyLabels.KeyF) this.keyLabels.KeyF = 'F';
    if (!this.keyLabels.KeyC) this.keyLabels.KeyC = 'C';
  }

  label(code) { return this.keyLabels[code] || code.replace('Key', ''); }

  onLockChange(fn) { this.lockListeners.add(fn); }

  // Pointer lock can be refused (sandboxed frames, some app views). In that case
  // switch to "free look": mouse movement still steers, the cursor stays visible.
  _lockRefused() {
    if (performance.now() - this.lastLockExit < 1600) return false; // normal cooldown after Esc
    if (!this.fallback) {
      this.fallback = true;
      console.info('[input] pointer lock unavailable, using free-look mode');
    }
    this._setFallbackLocked(true);
    return true;
  }

  _setFallbackLocked(v) {
    if (this.locked === v) return;
    this.locked = v;
    if (!v) this.lastLockExit = 0;
    this.lockListeners.forEach(fn => fn(v));
  }

  requestLock() {
    if (this.locked) return Promise.resolve(true);
    if (this.fallback || !this.canvas.requestPointerLock) {
      this.fallback = true;
      this._setFallbackLocked(true);
      return Promise.resolve(true);
    }
    try {
      // raw mouse input (no OS acceleration) where the browser supports it
      const r = this.canvas.requestPointerLock({ unadjustedMovement: true });
      if (r && r.then) {
        return r.then(() => true).catch(() => {
          let r2;
          try { r2 = this.canvas.requestPointerLock(); } catch (e) { r2 = null; }
          if (r2 && r2.then) return r2.then(() => true).catch(() => (this._lockRefused() ? true : false));
          return this._lockRefused() ? true : false;
        });
      }
      return Promise.resolve(true);
    } catch (e) {
      return Promise.resolve(this._lockRefused());
    }
  }

  exitLock() {
    if (this.fallback) { this._setFallbackLocked(false); return; }
    if (document.pointerLockElement) document.exitPointerLock();
  }

  down(code) { return this.keys.has(code); }
  hit(code) { return this.pressed.has(code); }
  mouseHit(btn) { return this.mousePressed.has(btn); }
  mouseDown(btn) { return (this.mouseButtons & (1 << btn)) !== 0; }

  moveAxes() {
    let f = 0, s = 0;
    if (this.down('KeyW') || this.down('ArrowUp')) f += 1;
    if (this.down('KeyS') || this.down('ArrowDown')) f -= 1;
    if (this.down('KeyD') || this.down('ArrowRight')) s += 1;
    if (this.down('KeyA') || this.down('ArrowLeft')) s -= 1;
    if (this.touch.active) {
      f += -this.touch.moveY;
      s += this.touch.moveX;
    }
    return { forward: Math.max(-1, Math.min(1, f)), side: Math.max(-1, Math.min(1, s)) };
  }

  jumpHeld() {
    return this.down('Space') || this.touch.jump || this.wheelJumpTicks > 0;
  }

  physicsTick() {
    if (this.wheelJumpTicks > 0) this.wheelJumpTicks--;
  }

  consumeMouse() {
    // touch look arrives in bursts; ease it over frames (mouse stays raw)
    const tx = this.touch.lookDX + (this._tcx || 0), ty = this.touch.lookDY + (this._tcy || 0);
    const ax = tx * 0.6, ay = ty * 0.6;
    this._tcx = Math.abs(tx - ax) > 0.05 ? tx - ax : 0;
    this._tcy = Math.abs(ty - ay) > 0.05 ? ty - ay : 0;
    const dx = this.mouseDX + ax, dy = this.mouseDY + ay;
    this.mouseDX = 0; this.mouseDY = 0;
    this.touch.lookDX = 0; this.touch.lookDY = 0;
    return [dx, dy];
  }

  endFrame() {
    this.pressed.clear();
    this.mousePressed.clear();
    this.touch.jumpPressed = false;
  }
}
