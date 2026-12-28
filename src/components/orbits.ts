import type { Orbit } from './OrbitingRings';

// The cube in Skills. Its two rings lean in opposite directions, so they always
// cross, and the three beads are spread evenly around it.
export const cube: Orbit = {
  picture: '/skills-cube-only.webp',
  bead: '/skills-bead.webp',
  width: 900,
  height: 546,
  middle: { x: 450, y: 262 },
  outline: 'M448 50 612 113 629 130 629 348 621 358 447 450 259 358 252 346 252 150 268 124Z',
  rings: [
    { radius: 316, start: Math.PI / 2, beads: [1.97] },
    { radius: 334, start: -Math.PI / 2, beads: [0.93, 3.03] },
  ],
  lean: 0.35,
  lookingDown: 0.42,
  camera: 1500,
  thickness: 1,
  beadSize: 58,
};

// The graduation cap in Education, with one ring and two beads opposite each other.
export const cap: Orbit = {
  picture: '/education-cap.webp',
  bead: '/education-bead.webp',
  width: 1610,
  height: 977,
  middle: { x: 805, y: 445 },
  outline:
    'M765 157 1414 327 1430 338 1430 353 1415 361 1303 402 1304 472 1318 485 1322 560 1352 700 1347 800 1312 898 1250 912 1130 872 1090 828 1090 792 1200 742 1240 640 1262 560 1262 485 1277 472 1276 414 1090 484 1121 630 1127 660 1120 692 1080 723 1000 754 900 771 800 776 700 771 600 758 500 726 450 692 439 660 444 620 487 478 186 386 184 364Z',
  rings: [{ radius: 690, start: Math.PI / 2, beads: [0.4, 0.4 + Math.PI] }],
  lean: 0.32,
  lookingDown: 0.36,
  camera: 4000,
  thickness: 2.2,
  beadSize: 66,
};
