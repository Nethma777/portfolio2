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
  brightness: 1,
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
  brightness: 1,
};

// The laptop in Achievements. Its ring starts where the ring in the supplied picture was.
export const laptop: Orbit = {
  picture: '/achievements-laptop.webp',
  bead: '/education-bead.webp', // the same glass bead as the cap
  width: 1611,
  height: 976,
  middle: { x: 771, y: 454 },
  outline:
    'M425 162 1020 94 1036 100 1050 118 1049 140 1028 240 986 440 983 460 966 482 1000 486 1100 535 1265 615 1275 630 1274 652 1258 670 655 827 615 821 553 764 480 700 418 653 387 622 386 594 394 587 372 571 361 557 362 540 369 432 383 200 390 186Z',
  rings: [{ radius: 595, start: Math.PI / 2, beads: [1.17, 3.89] }],
  lean: 0.27,
  lookingDown: 0.38,
  camera: 4000,
  thickness: 2.2,
  beadSize: 66,
  brightness: 1.7,
};
