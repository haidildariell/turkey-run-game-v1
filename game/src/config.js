// Turkey Run — shared tuning, palette and game constants.
var TR = window.TR || (window.TR = {});

TR.CONFIG = {
  width: 1280,
  height: 720,
  groundY: 600,
  turkeyX: 250,
  gravity: 0.85,
  jumpVelocity: -16.5,
  doubleJumpVelocity: -14,
  baseSpeed: 6.2,
  maxSpeed: 13.5,
  speedRampPerMeter: 0.0022,
  escapeDistance: 3000,
  startLives: 3,
  cornScore: 50,
  featherScore: 25,
  meterScore: 1,
  milestoneEvery: 500,
  spawnGapMin: 260,
  spawnGapMax: 560,
  farmerCatchGap: 46,
  farmerDriftBack: 0.35
};

TR.PALETTE = {
  skyTop: "#f7b733",
  skyMid: "#fc8a3d",
  skyLow: "#e2572b",
  sun: "#ffd94d",
  hillFar: "#a3542a",
  hillNear: "#7a3b1e",
  ground: "#8a5a2b",
  groundTop: "#c98a3f",
  fence: "#5d3a1a",
  leafOrange: "#e8722a",
  leafRed: "#c0392b",
  leafGold: "#f1c40f",
  turkeyBody: "#8d5a2b",
  turkeyBelly: "#c98a3f",
  turkeyHead: "#d98c4a",
  turkeyWattle: "#c0392b",
  turkeyBeak: "#f39c12",
  featherBrown: "#6e4423",
  featherGold: "#e8a33d",
  farmerShirt: "#2e6da4",
  farmerPants: "#4a3220",
  farmerSkin: "#e8b98a",
  farmerHat: "#f4d03f",
  ovenBody: "#3d3d3d",
  ovenFire: "#ff6b1a",
  ovenGlow: "#ffd23f",
  knifeBlade: "#dfe6e9",
  knifeHandle: "#5d3a1a",
  cornYellow: "#f7dc3f",
  cornGreen: "#27ae60",
  hudPanel: "rgba(43,22,8,0.78)",
  hudText: "#ffe9b0",
  hudAccent: "#ffd23f",
  danger: "#ff3b30",
  good: "#7be495"
};

TR.STAGES = [
  { from: 0,    name: "THE FARMYARD",  sky: ["#f7b733", "#fc8a3d", "#e2572b"], sign: "FARMYARD" },
  { from: 1000, name: "THE CORNFIELD", sky: ["#f2a541", "#e07b2e", "#b6501f"], sign: "CORNFIELD" },
  { from: 2000, name: "THE KITCHEN",   sky: ["#e88a3a", "#c65a24", "#8e3a16"], sign: "KITCHEN — ALMOST FREE!" }
];

TR.MESSAGES = {
  title: "TURKEY RUN",
  subtitle: "Escape Thanksgiving!",
  tagline: "Farmer Gus wants you for dinner. Run, jump, duck — and don't get carved.",
  caught: "CAUGHT!",
  caughtSub: "Farmer Gus got you... Thanksgiving dinner it is.",
  escaped: "ESCAPED!",
  escapedSub: "You outran the farmer, the oven and the knife. Free at last!"
};
