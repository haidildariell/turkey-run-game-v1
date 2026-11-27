// Turkey Run — small seeded random number generator (mulberry32).
// Screenshot mode uses a fixed seed so every shot is reproducible.
var TR = window.TR || (window.TR = {});

TR.createSeededRandom = function makeSeededRandom(seed) {
  var state = seed >>> 0;
  return function nextSeededRandom() {
    state = (state + 0x6D2B79F5) >>> 0;
    var t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

TR.pickFromSeeded = function pickFromSeeded(rng, list) {
  return list[Math.floor(rng() * list.length)];
};

TR.rangeFromSeeded = function rangeFromSeeded(rng, min, max) {
  return min + rng() * (max - min);
};
