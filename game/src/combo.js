// Turkey Run — pickup combo: chained corn/feathers raise a score multiplier.
// Every 3 pickups without a break steps the multiplier up one level;
// taking a hit or letting the timer run out breaks the chain.
var TR = window.TR || (window.TR = {});

TR.createCombo = function createCombo() {
  var combo = {
    count: 0,
    timer: 0,
    best: 0,
    window: 150
  };

  combo.multiplier = function comboMultiplier() {
    if (combo.count < 3) return 1;
    return 1 + Math.floor((combo.count - 1) / 3);
  };

  combo.addPickup = function addComboPickup() {
    combo.count += 1;
    combo.timer = combo.window;
    if (combo.count > combo.best) combo.best = combo.count;
    return combo.multiplier();
  };

  combo.scoreFor = function comboScoreFor(basePoints) {
    return basePoints * combo.multiplier();
  };

  combo.tick = function tickCombo() {
    if (combo.timer > 0) {
      combo.timer -= 1;
      if (combo.timer === 0) combo.count = 0;
    }
  };

  combo.breakChain = function breakComboChain() {
    combo.count = 0;
    combo.timer = 0;
  };

  combo.reset = function resetCombo() {
    combo.count = 0;
    combo.timer = 0;
    combo.best = 0;
  };

  combo.label = function comboLabel() {
    if (combo.count < 2) return "";
    return "COMBO x" + combo.count + "  •  x" + combo.multiplier() + " PTS";
  };

  return combo;
};
