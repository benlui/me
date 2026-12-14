// Target definitions in 1024x1024 stage coordinates (scaled from 2048x2048 q1005.png)
const STAGE_SIZE = {
  width: 1024,
  height: 1024
};

const TARGETS = [
  {
    id: "nodejs-logo",
    num: 1,
    title: "Node.JS logo",
    clue: "A green hexagonal cookie frosted with JS among the holiday treats",
    cx: 418,
    cy: 848,
    rx: 78,
    ry: 50,
    hitRx: 86,
    hitRy: 58,
    angle: 0,
    badgeOffset: { x: -64, y: -44 }
  },
  {
    id: "openshift-logo",
    num: 2,
    title: "OpenShift logo",
    clue: "A red segmented ring emblem on the front of the cocoa mug",
    cx: 705,
    cy: 730,
    rx: 78,
    ry: 68,
    hitRx: 86,
    hitRy: 76,
    angle: 0,
    badgeOffset: { x: 64, y: -56 }
  },
  {
    id: "mysql-logo",
    num: 3,
    title: "MySQL logo",
    clue: "A dolphin outline etched into the wooden desk in the bottom right",
    cx: 856,
    cy: 934,
    rx: 112,
    ry: 36,
    hitRx: 120,
    hitRy: 44,
    angle: 24,
    badgeOffset: { x: -96, y: -48 }
  }
];
