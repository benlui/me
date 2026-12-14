// Target definitions in 1024x565 stage coordinates (scaled from 2784x1536 q1002.png)
const STAGE_SIZE = {
  width: 1024,
  height: 565
};

const TARGETS = [
  {
    id: "physics",
    num: 1,
    title: "PHYSICS",
    clue: "Hidden in the subtitle beneath RESEARCHERS",
    cx: 322,
    cy: 204,
    rx: 48,
    ry: 16,
    hitRx: 56,
    hitRy: 24,
    angle: 0,
    badgeOffset: { x: -60, y: -12 }
  },
  {
    id: "chemistry",
    num: 2,
    title: "CHEMISTRY",
    clue: "Tucked beneath the lab glassware in Secure Data Storage",
    cx: 491,
    cy: 386,
    rx: 54,
    ry: 16,
    hitRx: 62,
    hitRy: 24,
    angle: 0,
    badgeOffset: { x: 0, y: 26 }
  },
  {
    id: "biology",
    num: 3,
    title: "BIOLOGY",
    clue: "Along the bottom caption bar outside the chalkboard frame",
    cx: 356,
    cy: 544,
    rx: 48,
    ry: 16,
    hitRx: 53,
    hitRy: 24,
    angle: 0,
    badgeOffset: { x: -62, y: 0 }
  }
];
