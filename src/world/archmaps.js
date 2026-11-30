// Hand-designed enclosed bhop maps (original layouts). Each map is a chain of
// stage rooms; every stage is authored with deterministic block patterns.

export const ARCH_MAPS = [
  // ---------------------------------------------------------------- TIER 1
  {
    id: 'b01', name: 'Toy Box', style: 'toys', tier: 1, seed: 11,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(3, { D: 185, size: 150 }).pillars(3, { D: 190, size: 120, amp: 70 }).ring({ far: 660, dy: 100, side: -120, size: 200 }).secret({ side: 1 }));
      c.stage({}, s => s.zig(7, { D: 190, size: 128, amp: 64 }));
      c.turn('right');
      c.stage({}, s => s.line(2, { D: 190, size: 136 }).surf(1));
      c.stage({}, s => s.stairs(4, { D: 175, size: 136, rise: 24 }).line(3, { D: 190, size: 128 }).secret({ side: -1 }));
      c.stage({}, s => s.wave(9, { D: 192, size: 124, amp: 150, period: 9 }).secret({ side: 1, off: 190 }));
      c.finish();
    },
  },
  {
    id: 'b02', name: 'Marble Steps', style: 'ruins', tier: 1, seed: 12,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(4, { D: 185, size: 128 }).diag(5, { D: 190, size: 120, from: 0, to: 180 }).secret({ side: -1, off: 260 }));
      c.stage({ roof: true }, s => s.pairs(6, { D: 195, size: 112, gapX: 260 }));
      c.turn('left');
      c.stage({}, s => s.zig(8, { D: 195, size: 120, amp: 80 }).secret({ side: 1 }));
      c.stage({}, s => s.line(3, { D: 190, size: 128 }).stairs(3, { D: 180, size: 128, rise: 26 }).drop(3, { D: 200, size: 128, fall: 26 }).secret({ side: -1 }));
      c.stage({}, s => s.line(2, { D: 190, size: 136 }).surf(2, { curve: 0.3 }));
      c.finish();
    },
  },
  {
    id: 'b03', name: 'Vine Temple', style: 'jungle', tier: 1, seed: 13,
    build: (c) => {
      c.start();
      c.stage({}, s => s.wave(8, { D: 190, size: 128, amp: 120, period: 8 }).secret({ side: 1 }));
      c.stage({}, s => s.line(3, { D: 185, size: 128 }).column({ x: 0, dz: 190 }).diag(4, { D: 195, size: 120, from: 150, to: 150 }).diag(3, { D: 195, size: 120, from: 60, to: -60 }));
      c.turn('right');
      c.stage({}, s => s.line(2, { D: 190, size: 136 }).surf(1));
      c.stage({}, s => s.stairs(5, { D: 180, size: 132, rise: 28, amp: 50 }).ladderUp(224).secret({ side: -1, off: 160 }));
      c.stage({}, s => s.zig(8, { D: 195, size: 120, amp: 75 }).secret({ side: 1 }));
      c.finish();
    },
  },
  {
    id: 'b04', name: 'Frostbite Ridge', style: 'frost', tier: 1, seed: 14,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(7, { D: [180, 200], size: 132 }).secret({ side: -1 }));
      c.turn('left');
      c.stage({}, s => s.pairs(5, { D: 195, size: 116, gapX: 280 }).wave(5, { D: 195, size: 120, amp: 110, period: 5 }));
      c.stage({}, s => s.diag(7, { D: 195, size: 120, from: -190, to: 190 }).secret({ side: 1 }));
      c.turn('right');
      c.stage({}, s => s.stairs(4, { D: 180, size: 132, rise: 26 }).zig(5, { D: 195, size: 120, amp: 70 }).secret({ side: -1 }));
      c.stage({}, s => s.line(2, { D: 190, size: 136 }).surf(1));
      c.finish();
    },
  },
  {
    id: 'c01', name: 'Castle Keep', style: 'keep', tier: 1, seed: 51, autoTurn: false,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(5, { D: 185, size: 136 }).secret({ side: 1 }));
      c.stage({}, s => s.zig(6, { D: 190, size: 128, amp: 70 }).stairs(3, { D: 180, size: 132, rise: 26 }));
      c.turn('left');
      c.stage({}, s => s.line(2, { D: 190, size: 136 }).surf(1));
      c.stage({}, s => s.pairs(5, { D: 195, size: 116, gapX: 260 }).secret({ side: -1 }));
      c.turn('right');
      c.stage({}, s => s.line(2, { D: 185, size: 136 }).ladderUp(224).zig(5, { D: 195, size: 120, amp: 75 }));
      c.finish();
    },
  },
  {
    id: 'o01', name: 'Petal Drift', style: 'sakura', tier: 1, seed: 15,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(4, { D: 182, size: 140 }).wave(6, { D: 188, size: 132, amp: 120, period: 6 }).secret({ side: 1 }));
      c.stage({}, s => s.stairs(4, { D: 182, size: 136, rise: 26, amp: 60 }).line(3, { D: 190, size: 130 }));
      c.turn('left');
      c.stage({}, s => s.line(2, { D: 190, size: 136 }).surf(1));
      c.stage({}, s => s.zig(6, { D: 190, size: 128, amp: 80 }).pad({ D: 190, size: 150, rise: 140, landD: 240, land: 200 }));
      c.stage({}, s => s.diag(6, { D: 192, size: 126, from: -170, to: 170 }).secret({ side: -1 }));
      c.finish();
    },
  },
  {
    id: 'o02', name: 'Lagoon Planks', style: 'tropic', tier: 1, seed: 16,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(6, { D: 180, size: 150 }).secret({ side: -1 }));
      c.stage({}, s => s.zig(6, { D: 186, size: 142, amp: 70 }).boost({ D: 186, size: 150, gapD: 420, land: 220 }));
      c.turn('right');
      c.stage({}, s => s.wave(7, { D: 188, size: 140, amp: 140, period: 7 }).secret({ side: 1 }));
      c.stage({}, s => s.stairs(3, { D: 184, size: 140, rise: 28 }).line(3, { D: 190, size: 136 }).drop(3, { D: 196, size: 136, fall: 28 }));
      c.stage({}, s => s.line(2, { D: 190, size: 136 }).surf(2, { transfer: true }));
      c.finish();
    },
  },
  {
    id: 'c02', name: 'Old Mine', style: 'mine', tier: 1, seed: 52, autoTurn: false,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(4, { D: 185, size: 140 }).wave(6, { D: 190, size: 128, amp: 120, period: 6 }));
      c.stage({ roof: true }, s => s.sinkers(5, { D: 195, size: 128 }).secret({ side: 1 }));
      c.turn('right', { roof: true });
      c.stage({}, s => s.line(2, { D: 190, size: 136 }).surf(2, { curve: 0.35 }));
      c.stage({}, s => s.boost({ D: 190, size: 150, gapD: 430, land: 220 }).rail(448, { D: 210, width: 72 }).line(3, { D: 195, size: 130 }));
      c.turn('left');
      c.stage({}, s => s.stairs(4, { D: 180, size: 132, rise: 28, amp: 50 }).ladderUp(240).secret({ side: -1, off: 160 }));
      c.finish();
    },
  },
  // ---------------------------------------------------------------- TIER 2
  {
    id: 'b05', name: 'Candy Arcade', style: 'toys', tier: 2, seed: 21,
    build: (c) => {
      c.start();
      c.stage({}, s => s.zig(8, { D: [195, 225], size: 108, amp: 90 }).secret({ side: 1 }));
      c.stage({}, s => s.line(4, { D: 210, size: 104 }).boost({ power: 620, gapD: 420 }).rail(448, { D: 230 }));
      c.turn('right');
      c.stage({}, s => s.line(2, { D: 200, size: 128 }).surf(2, { curve: 0.45 }));
      c.stage({}, s => s.wave(10, { D: 220, size: 100, amp: 170, period: 6 }).secret({ side: -1 }));
      c.stage({}, s => s.pairs(6, { D: 225, size: 96, gapX: 300 }).sinkers(4, { D: 215, size: 104 }).secret({ side: 1 }));
      c.finish();
    },
  },
  {
    id: 'b06', name: 'Cloud Garden', style: 'sakura', tier: 2, seed: 22,
    build: (c) => {
      c.start();
      c.stage({}, s => s.diag(6, { D: 210, size: 108, from: -180, to: 180 }).diag(6, { D: 215, size: 104, from: 140, to: -140 }).secret({ side: -1, off: 160 }));
      c.stage({}, s => s.line(3, { D: 205, size: 112 }).pad({ power: 700, rise: 180, landD: 280 }).zig(5, { D: 215, size: 104, amp: 80 }));
      c.turn('left');
      c.stage({}, s => s.sinkers(6, { D: [205, 225], size: 108 }).secret({ side: 1 }));
      c.stage({}, s => s.stairs(4, { D: 200, size: 112, rise: 30, amp: 70 }).ladderUp(240).secret({ side: 1, off: 160 }));
      c.stage({}, s => s.line(2, { D: 200, size: 128 }).surf(3, { mega: true }));
      c.finish();
    },
  },
  {
    id: 'c03', name: 'Sakura Dojo', style: 'dojo', tier: 2, seed: 53, autoTurn: false,
    build: (c) => {
      c.start();
      c.stage({}, s => s.zig(8, { D: [195, 220], size: 112, amp: 85 }).secret({ side: 1 }));
      c.stage({}, s => s.line(2, { D: 200, size: 128 }).surf(3, { mega: true }));
      c.turn('left');
      c.stage({}, s => s.diag(6, { D: 210, size: 108, from: -180, to: 180 }).pad({ D: 200, size: 150, rise: 170, landD: 250, land: 200 }));
      c.stage({}, s => s.pairs(5, { D: 215, size: 104, gapX: 280 }).sinkers(4, { D: 210, size: 110 }).secret({ side: -1 }));
      c.turn('right');
      c.stage({}, s => s.wave(9, { D: 215, size: 104, amp: 170, period: 6 }));
      c.finish();
    },
  },
  {
    id: 'b07', name: 'Dust Devil', style: 'canyon', tier: 2, seed: 23,
    build: (c) => {
      c.start({ roof: true });
      c.stage({ roof: true }, s => s.line(4, { D: 205, size: 112 }).sinkZig(6, { D: 215, size: 104, amp: 80 }).secret({ side: 1 }));
      c.stage({ roof: true }, s => s.wave(10, { D: 220, size: 100, amp: 160, period: 5 }));
      c.turn('right', { roof: true });
      c.stage({}, s => s.line(2, { D: 200, size: 128 }).surf(2, { transfer: true }));
      c.stage({ roof: true }, s => s.diag(5, { D: 215, size: 104, from: -170, to: 170 }).pairs(4, { D: 225, size: 96, gapX: 280 }).secret({ side: -1 }));
      c.stage({ roof: true }, s => s.zig(8, { D: [210, 235], size: 100, amp: 95 }).secret({ side: 1 }));
      c.finish({ roof: true });
    },
  },
  {
    id: 'b08', name: 'Coral Bay', style: 'tropic', tier: 2, seed: 24,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(5, { D: [200, 230], size: 108 }).boost({ power: 640, gapD: 430 }).secret({ side: -1 }));
      c.turn('left');
      c.stage({}, s => s.wave(10, { D: 225, size: 100, amp: 190, period: 7 }).secret({ side: 1 }));
      c.stage({}, s => s.drop(4, { D: 210, size: 108, fall: 28 }).zig(6, { D: 225, size: 100, amp: 90 }));
      c.turn('right');
      c.stage({}, s => s.pairs(5, { D: 225, size: 96, gapX: 320 }).line(4, { D: 230, size: 100 }).secret({ side: 1 }));
      c.stage({}, s => s.line(2, { D: 200, size: 128 }).surf(3, { mega: true }));
      c.finish();
    },
  },
  {
    id: 'o03', name: 'Olympus Gate', style: 'ruins', tier: 2, seed: 25,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(3, { D: 196, size: 118 }).pairs(5, { D: 200, size: 108, gapX: 250 }).secret({ side: 1 }));
      c.stage({}, s => s.stairs(4, { D: 192, size: 116, rise: 30, amp: 70 }).zig(5, { D: 205, size: 112, amp: 85 }));
      c.turn('left');
      c.stage({}, s => s.line(2, { D: 200, size: 128 }).surf(4, { curve: 0.3 }));
      c.stage({}, s => s.sinkers(6, { D: [198, 212], size: 114 }).secret({ side: -1 }));
      c.stage({}, s => s.wave(8, { D: 206, size: 110, amp: 170, period: 6 }).pad({ D: 200, size: 150, rise: 150, landD: 250, land: 200 }));
      c.finish();
    },
  },
  {
    id: 'o04', name: 'Ice Fang', style: 'frost', tier: 2, seed: 26,
    build: (c) => {
      c.start();
      c.stage({}, s => s.zig(7, { D: [196, 212], size: 116, amp: 90 }).secret({ side: 1 }));
      c.stage({}, s => s.line(3, { D: 200, size: 114 }).pairs(4, { D: 205, size: 108, gapX: 260 }).line(3, { D: 205, size: 116 }));
      c.turn('right');
      c.stage({}, s => s.diag(5, { D: 206, size: 112, from: 180, to: -180 }).diag(4, { D: 206, size: 112, from: -120, to: 120 }).secret({ side: -1 }));
      c.stage({}, s => s.stairs(4, { D: 196, size: 116, rise: 30 }).drop(4, { D: 210, size: 112, fall: 30, amp: 60 }));
      c.stage({}, s => s.line(2, { D: 200, size: 128 }).surf(5, { transfer: true }));
      c.finish();
    },
  },
  {
    id: 'c04', name: 'Ice Cavern', style: 'icecave', tier: 2, seed: 54, autoTurn: false,
    build: (c) => {
      c.start({ roof: true });
      c.stage({ roof: true }, s => s.line(4, { D: 200, size: 118 }).zig(6, { D: 210, size: 110, amp: 85 }).secret({ side: 1 }));
      c.stage({ roof: true }, s => s.line(2, { D: 200, size: 128 }).surf(3, { curve: 0.3, faces: [1, 1, 1] }));
      c.turn('right', { roof: true });
      c.stage({ roof: true }, s => s.sinkZig(6, { D: [205, 220], size: 112, amp: 80 }).secret({ side: -1 }));
      c.stage({ roof: true }, s => s.boost({ D: 200, size: 150, gapD: 450, land: 230 }).diag(5, { D: 215, size: 108, from: 160, to: -160 }));
      c.turn('left', { roof: true });
      c.stage({ roof: true }, s => s.stairs(4, { D: 200, size: 116, rise: 30, amp: 60 }).ladderUp(240).wave(5, { D: 215, size: 108, amp: 140, period: 5 }));
      c.finish({ roof: true });
    },
  },
  // ---------------------------------------------------------------- TIER 3
  {
    id: 'b09', name: 'Ember Steps', style: 'volcano', tier: 3, seed: 31,
    build: (c) => {
      c.start();
      c.stage({ W: 720 }, s => s.line(4, { D: [205, 240], size: 100 }).wave(10, { D: 250, size: 92, amp: 220, period: 6 }).secret({ side: 1 }));
      c.stage({}, s => s.boost({ power: 760, gapD: 480 }).rail(512, { D: 250, width: 40 }).zig(6, { D: 255, size: 92, amp: 100 }));
      c.turn('left');
      c.stage({}, s => s.line(2, { D: 212, size: 120 }).surf(5, { mega: true, curve: 0.3 }));
      c.stage({}, s => s.sinkZig(8, { D: [225, 250], size: 96, amp: 90 }).secret({ side: -1 }));
      c.stage({ W: 720 }, s => s.diag(6, { D: 250, size: 92, from: 220, to: -220 }).diag(6, { D: 255, size: 92, from: -180, to: 180 }));
      c.turn('right');
      c.stage({}, s => s.pairs(6, { D: 255, size: 88, gapX: 320 }).line(4, { D: 260, size: 92 }).secret({ side: 1 }));
      c.finish();
    },
  },
  {
    id: 'b10', name: 'Red Rock Run', style: 'canyon', tier: 3, seed: 32,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(3, { D: 210, size: 104 }).sinkers(6, { D: [225, 245], size: 96 }).secret({ side: 1 }));
      c.stage({}, s => s.pad({ power: 760, rise: 220, landD: 300 }).zig(7, { D: 245, size: 92, amp: 105 }));
      c.turn('right');
      c.stage({ W: 720 }, s => s.wave(10, { D: 250, size: 90, amp: 230, period: 5 }).secret({ side: -1 }));
      c.stage({}, s => s.stairs(4, { D: 225, size: 100, rise: 32, amp: 80 }).ladderUp(256).secret({ side: 1, off: 170 }));
      c.stage({}, s => s.sinkZig(8, { D: [235, 255], size: 92, amp: 95 }));
      c.stage({}, s => s.line(2, { D: 212, size: 120 }).surf(3, { transfer: true }));
      c.finish();
    },
  },
  {
    id: 'c05', name: 'Sun Tomb', style: 'temple', tier: 3, seed: 55, autoTurn: false,
    build: (c) => {
      c.start();
      c.stage({ W: 720 }, s => s.line(3, { D: 210, size: 108 }).wave(9, { D: 235, size: 98, amp: 200, period: 6 }).secret({ side: 1 }));
      c.stage({}, s => s.line(2, { D: 215, size: 120 }).surf(4, { mega: true, transfer: true }));
      c.turn('left');
      c.stage({}, s => s.sinkZig(7, { D: [220, 240], size: 100, amp: 95 }).secret({ side: -1 }));
      c.stage({}, s => s.pad({ D: 210, size: 150, rise: 200, landD: 280, land: 190 }).rail(512, { D: 240, width: 64 }).zig(5, { D: 240, size: 100, amp: 100 }));
      c.turn('right');
      c.stage({}, s => s.pairs(6, { D: 240, size: 96, gapX: 300 }).boost({ D: 220, size: 150, gapD: 480, land: 220 }));
      c.finish();
    },
  },
  {
    id: 'b11', name: 'Aurora Peaks', style: 'frost', tier: 3, seed: 33, gravity: 0.7,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(5, { D: [230, 280], size: 104 }).secret({ side: 1 }));
      c.stage({ W: 760 }, s => s.wave(10, { D: 285, size: 96, amp: 240, period: 6 }));
      c.turn('left');
      c.stage({}, s => s.line(2, { D: 212, size: 120 }).surf(2, { curve: 0.5 }));
      c.stage({}, s => s.pad({ power: 640, rise: 260, landD: 360 }).zig(7, { D: 290, size: 92, amp: 120 }).secret({ side: -1 }));
      c.stage({}, s => s.boost({ power: 820, gapD: 560 }).rail(512, { D: 290, width: 44 }).line(4, { D: 300, size: 92 }).secret({ side: 1 }));
      c.finish();
    },
  },
  {
    id: 'b12', name: 'Sky Lanterns', style: 'sakura', tier: 3, seed: 34,
    build: (c) => {
      c.start();
      c.stage({}, s => s.zig(9, { D: [220, 250], size: 96, amp: 110 }).secret({ side: 1 }));
      c.turn('right');
      c.stage({ W: 720 }, s => s.diag(5, { D: 250, size: 92, from: -220, to: 220 }).column({ x: 0, dz: 120 }).diag(5, { D: 250, size: 92, from: 220, to: -220 }));
      c.stage({}, s => s.sinkers(7, { D: [235, 255], size: 92 }).secret({ side: -1 }));
      c.turn('left');
      c.stage({}, s => s.wave(10, { D: 255, size: 88, amp: 200, period: 5 }).secret({ side: 1 }));
      c.stage({}, s => s.line(2, { D: 212, size: 120 }).surf(4, { mega: true, transfer: true }));
      c.finish();
    },
  },
  {
    id: 'o05', name: 'Lost Idol', style: 'jungle', tier: 3, seed: 35,
    build: (c) => {
      c.start();
      c.stage({ W: 700 }, s => s.wave(9, { D: [215, 235], size: 102, amp: 200, period: 6 }).secret({ side: 1 }));
      c.stage({}, s => s.line(3, { D: 220, size: 104 }).boost({ power: 700, gapD: 450 }).zig(5, { D: 228, size: 100, amp: 95 }));
      c.turn('left');
      c.stage({}, s => s.line(2, { D: 212, size: 120 }).surf(6, { transfer: true }));
      c.stage({}, s => s.sinkZig(6, { D: [220, 236], size: 100, amp: 85 }).secret({ side: -1 }));
      c.stage({}, s => s.stairs(4, { D: 214, size: 104, rise: 32, amp: 80 }).ladderUp(224).secret({ side: 1, off: 160 }));
      c.finish();
    },
  },
  {
    id: 'o06', name: 'Colossus', style: 'ruins', tier: 3, seed: 36,
    build: (c) => {
      c.start();
      c.stage({ W: 720 }, s => s.diag(5, { D: 228, size: 100, from: -210, to: 210 }).column({ x: 0, dz: 120 }).diag(5, { D: 228, size: 100, from: 210, to: -210 }));
      c.stage({}, s => s.pairs(6, { D: 225, size: 98, gapX: 270 }).secret({ side: -1 }));
      c.turn('right');
      c.stage({}, s => s.zig(8, { D: [222, 242], size: 98, amp: 110 }).secret({ side: 1 }));
      c.stage({}, s => s.line(3, { D: 224, size: 102 }).rail(480, { D: 232, width: 64 }).wave(5, { D: 235, size: 98, amp: 160, period: 5 }));
      c.stage({}, s => s.line(2, { D: 212, size: 120 }).surf(3, { curve: 0.4 }));
      c.finish();
    },
  },
  {
    id: 'c06', name: 'Test Facility', style: 'facility', tier: 3, seed: 56, autoTurn: false,
    build: (c) => {
      c.start({ roof: true });
      c.stage({ roof: true }, s => s.zig(8, { D: [215, 240], size: 100, amp: 100 }).secret({ side: 1 }));
      c.stage({ roof: true }, s => s.boost({ D: 210, size: 150, gapD: 470, land: 220 }).boost({ D: 210, size: 150, gapD: 500, land: 230 }).line(3, { D: 235, size: 104 }));
      c.turn('left', { roof: true });
      c.stage({}, s => s.line(2, { D: 215, size: 120 }).surf(3, { mega: true, curve: 0.4 }));
      c.stage({ roof: true }, s => s.sinkers(7, { D: [225, 245], size: 98 }).secret({ side: -1 }));
      c.turn('right', { roof: true });
      c.stage({ roof: true }, s => s.stairs(4, { D: 215, size: 104, rise: 32, amp: 80 }).ladderUp(256).diag(5, { D: 240, size: 96, from: -180, to: 180 }));
      c.finish({ roof: true });
    },
  },
  // ---------------------------------------------------------------- TIER 4
  {
    id: 'b13', name: 'Magma Core', style: 'volcano', tier: 4, seed: 41,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(3, { D: [197, 225], size: 96 }).zig(8, { D: 243, size: 84, amp: 120 }).secret({ side: 1 }));
      c.stage({}, s => s.sinkZig(8, { D: [225, 243], size: 84, amp: 110 }));
      c.turn('left');
      c.stage({}, s => s.line(2, { D: 222, size: 114 }).surf(5, { mega: true, transfer: true }));
      c.stage({ W: 760 }, s => s.wave(12, { D: 248, size: 80, amp: 260, period: 6 }).secret({ side: -1 }));
      c.stage({}, s => s.pad({ power: 800, rise: 240, landD: 303 }).diag(6, { D: 248, size: 80, from: 200, to: -200 }).secret({ side: 1 }));
      c.turn('right');
      c.stage({}, s => s.pairs(6, { D: 253, size: 80, gapX: 340 }).sinkers(5, { D: 248, size: 84 }));
      c.finish();
    },
  },
  {
    id: 'b14', name: 'Serpent Ruins', style: 'jungle', tier: 4, seed: 42,
    build: (c) => {
      c.start({ roof: true });
      c.stage({ roof: true }, s => s.zig(10, { D: [207, 243], size: 84, amp: 115 }).secret({ side: 1 }));
      c.stage({ roof: true }, s => s.sinkers(8, { D: 239, size: 84 }).secret({ side: -1 }));
      c.turn('right', { roof: true });
      c.stage({ roof: true, W: 760 }, s => s.wave(12, { D: 248, size: 80, amp: 250, period: 4 }));
      c.stage({ roof: true }, s => s.diag(6, { D: 248, size: 80, from: -210, to: 210 }).sinkZig(6, { D: 243, size: 84, amp: 110 }).secret({ side: 1 }));
      c.stage({}, s => s.line(2, { D: 222, size: 114 }).surf(2, { transfer: true }));
      c.finish({ roof: true });
    },
  },
  {
    id: 'c07', name: 'Aqueduct', style: 'aqueduct', tier: 4, seed: 57, autoTurn: false,
    build: (c) => {
      c.start();
      c.stage({ W: 760 }, s => s.line(3, { D: [205, 230], size: 96 }).wave(11, { D: 250, size: 86, amp: 240, period: 5 }).secret({ side: 1 }));
      c.stage({}, s => s.line(2, { D: 220, size: 116 }).surf(5, { mega: true }));
      c.turn('right');
      c.stage({}, s => s.sinkZig(8, { D: [230, 250], size: 88, amp: 110 }).secret({ side: -1 }));
      c.stage({}, s => s.boost({ D: 220, size: 150, gapD: 500, land: 220 }).rail(576, { D: 250, width: 64 }).pairs(5, { D: 250, size: 86, gapX: 320 }));
      c.turn('left');
      c.stage({}, s => s.pad({ D: 220, size: 150, rise: 220, landD: 300, land: 190 }).zig(7, { D: 250, size: 86, amp: 120 }));
      c.stage({}, s => s.line(2, { D: 220, size: 116 }).surf(6, { transfer: true }));
      c.finish();
    },
  },
  {
    id: 'b15', name: 'Shipwreck Reef', style: 'tropic', tier: 4, autoTurn: false, seed: 43,
    build: (c) => {
      c.start();
      c.stage({ W: 760 }, s => s.line(3, { D: [202, 230], size: 92 }).wave(12, { D: 253, size: 80, amp: 250, period: 5 }).secret({ side: 1 }));
      c.stage({}, s => s.boost({ power: 880, gapD: 515 }).rail(576, { D: 262, width: 36 }).zig(6, { D: 262, size: 80, amp: 120 }));
      c.turn('left');
      c.stage({}, s => s.line(2, { D: 222, size: 114 }).surf(5, { mega: true }));
      c.stage({}, s => s.sinkZig(10, { D: [234, 257], size: 80, amp: 120 }).secret({ side: -1 }));
      c.turn('left');
      c.stage({}, s => s.pairs(6, { D: 262, size: 76, gapX: 340 }).line(5, { D: 266, size: 80 }).secret({ side: 1 }));
      c.finish();
    },
  },
  {
    id: 'b16', name: 'Bounce Castle', style: 'toys', tier: 4, seed: 44, gravity: 0.7,
    build: (c) => {
      c.start();
      c.stage({}, s => s.zig(9, { D: [220, 276], size: 88, amp: 130 }).secret({ side: 1 }));
      c.stage({ W: 800 }, s => s.wave(12, { D: 285, size: 84, amp: 280, period: 5 }));
      c.turn('right');
      c.stage({}, s => s.pad({ power: 660, rise: 280, landD: 349 }).sinkZig(7, { D: 276, size: 84, amp: 120 }).secret({ side: -1 }));
      c.stage({}, s => s.boost({ power: 900, gapD: 570 }).diag(6, { D: 285, size: 80, from: 220, to: -220 }).secret({ side: 1 }));
      c.stage({}, s => s.line(2, { D: 222, size: 114 }).surf(3, { curve: 0.35 }));
      c.finish();
    },
  },
  {
    id: 'o07', name: 'Mesa Madness', style: 'canyon', tier: 4, seed: 45,
    build: (c) => {
      c.start();
      c.stage({ W: 740 }, s => s.wave(10, { D: [235, 252], size: 92, amp: 230, period: 5 }).secret({ side: 1 }));
      c.stage({}, s => s.zig(8, { D: 248, size: 90, amp: 115 }).boost({ power: 760, gapD: 480 }));
      c.turn('left');
      c.stage({}, s => s.line(2, { D: 222, size: 114 }).surf(5, { transfer: true }));
      c.stage({}, s => s.sinkers(7, { D: [238, 254], size: 90 }).secret({ side: -1 }));
      c.stage({}, s => s.diag(6, { D: 250, size: 88, from: -220, to: 220 }).stairs(4, { D: 232, size: 94, rise: 32, amp: 90 }));
      c.finish();
    },
  },
  {
    id: 'o08', name: 'Caldera', style: 'volcano', tier: 4, seed: 46,
    build: (c) => {
      c.start();
      c.stage({}, s => s.zig(9, { D: [236, 254], size: 90, amp: 120 }).secret({ side: 1 }));
      c.stage({ W: 720 }, s => s.pairs(5, { D: 246, size: 90, gapX: 280 }).wave(5, { D: 250, size: 88, amp: 200, period: 5 }));
      c.turn('right');
      c.stage({}, s => s.line(3, { D: 240, size: 94 }).rail(520, { D: 250, width: 64 }).sinkZig(5, { D: 246, size: 90, amp: 100 }));
      c.stage({}, s => s.diag(6, { D: 252, size: 86, from: 230, to: -230 }).secret({ side: -1 }));
      c.stage({}, s => s.line(2, { D: 222, size: 114 }).surf(5, { mega: true, transfer: true }));
      c.finish();
    },
  },
  {
    id: 'c08', name: 'bhop_classic', style: 'grid', tier: 4, seed: 58, autoTurn: false,
    build: (c) => {
      c.start();
      c.stage({}, s => s.line(4, { D: [205, 235], size: 100 }).zig(8, { D: 248, size: 84, amp: 120 }).secret({ side: 1 }));
      c.stage({}, s => s.line(2, { D: 220, size: 116 }).surf(5, { mega: true }));
      c.turn('left');
      c.stage({ W: 760 }, s => s.wave(12, { D: 250, size: 80, amp: 250, period: 5 }).secret({ side: -1 }));
      c.stage({}, s => s.sinkers(6, { D: 245, size: 84 }).ladderUp(256).pairs(5, { D: 250, size: 80, gapX: 340 }));
      c.turn('right');
      c.stage({}, s => s.boost({ D: 220, size: 150, gapD: 520, land: 220 }).boost({ D: 220, size: 150, gapD: 540, land: 230 }).diag(6, { D: 250, size: 80, from: 220, to: -220 }));
      c.stage({}, s => s.line(2, { D: 220, size: 116 }).surf(3, { transfer: true }));
      c.finish();
    },
  },
];

export const ARCH_TUTORIAL = {
  id: 'tutorial', name: 'Training Ground', style: 'sakura', tier: 0, seed: 7, tutorial: true,
  build: (c) => {
    c.start();
    c.stage({}, s => s
      .tip('MOVE with {W}{A}{S}{D}, look with the MOUSE and press {SPACE} to jump onto the blocks', 'Drag the LEFT side to move, the RIGHT side to look. Tap {JUMP} onto the blocks', 1200)
      .line(2, { D: 175, size: 190 })
      .tip('FLIGHT RING! Jump through it', 'FLIGHT RING! Jump through it')
      .ring({ far: 640, dy: 140, side: 0, size: 240 })
      .tip('LAUNCH PAD! Land on the orange pad and it throws you up', 'LAUNCH PAD! Land on the orange pad and it throws you up')
      .pad({ D: 185, size: 180, rise: 170, landD: 230, land: 230 }));
    c.stage({}, s => s
      .tip('HOLD {SPACE} to BUNNY HOP. Never stop on the ground and you keep all your speed', 'HOLD {JUMP} to BUNNY HOP. Never stop on the ground and you keep all your speed')
      .line(4, { D: 182, size: 155 })
      .stairs(3, { D: 190, size: 155, rise: 32 })
      .drop(3, { D: 200, size: 155, fall: 32 }));
    c.turn('left');
    c.stage({}, s => s
      .tip('AIR STRAFE: in the air hold {A} + move the mouse LEFT, then {D} + mouse RIGHT', 'AIR STEER: in the air drag the stick LEFT or RIGHT to carve through the turns')
      .wave(7, { D: 185, size: 150, amp: 130, period: 7 }));
    c.stage({}, s => s
      .tip('SPEED BOOSTER! Hop onto the glowing pad and fly over the gap', 'SPEED BOOSTER! Hop onto the glowing pad and fly over the gap')
      .line(2, { D: 185, size: 150 })
      .boost({ D: 185, size: 160, gapD: 470, land: 230 })
      .tip('FALLING BLOCKS! They drop after you land, so keep hopping', 'FALLING BLOCKS! They drop after you land, so keep hopping')
      .sinkers(4, { D: 200, size: 150 }));
    c.stage({}, s => s
      .tip('FLIGHT RING! Hop through the glowing ring and it throws you onto the next platform', 'FLIGHT RING! Hop through the glowing ring and it throws you onto the next platform')
      .line(2, { D: 185, size: 150 })
      .ring({ far: 700, dy: 120, side: 0, size: 210 })
      .ring({ far: 780, dy: -90, side: 110, size: 210 })
      .tip('SKETCHY PILLARS! Tiny tops at odd heights. Keep hopping, don\'t stop', 'SKETCHY PILLARS! Tiny tops at odd heights. Keep hopping, don\'t stop')
      .pillars(4, { D: 190, size: 112, amp: 60 }));
    c.stage({}, s => s
      .tip('SURF RAMP! Land on the slope and ride it down. Press {SPACE} in the GOLD GATE at the end to blast into the sky', 'SURF RAMP! Land on the slope and ride it down. Press {JUMP} in the GOLD GATE at the end to blast into the sky')
      .line(2, { D: 185, size: 150 })
      .surf(1));
    c.turn('right');
    c.stage({}, s => s
      .tip('GAIN SPEED: release {W} in the air and alternate {A}+left / {D}+right every jump', 'GAIN SPEED: steer left, then right, every jump. Grab the glowing CORE on the side!')
      .zig(6, { D: [185, 205], size: 140, amp: 70 })
      .secret({ side: 1, off: 200 })
      .stairs(3, { D: 190, size: 150, rise: 30 })
      .tip('DOUBLE LAUNCH! Pad to pad, straight to the finish', 'DOUBLE LAUNCH! Pad to pad, straight to the finish')
      .pad({ D: 190, size: 170, rise: 150, landD: 240, land: 200 })
      .pad({ D: 200, size: 180, rise: 160, landD: 250, land: 240 }));
    c.finish();
  },
};
