// Turkey Run — tiny WebAudio sound effects, all synthesized in code.
var TR = window.TR || (window.TR = {});

TR.createAudio = function createAudio() {
  var audio = {
    ctx: null,
    muted: false,
    enabled: true
  };

  audio.unlock = function unlockAudio() {
    if (!audio.ctx) {
      try {
        var Ctor = window.AudioContext || window.webkitAudioContext;
        audio.ctx = new Ctor();
      } catch (err) {
        audio.enabled = false;
      }
    }
    if (audio.ctx && audio.ctx.state === "suspended") audio.ctx.resume();
  };

  audio.tone = function playTone(freq, dur, type, vol, slideTo) {
    if (!audio.enabled || audio.muted || !audio.ctx) return;
    try {
      var now = audio.ctx.currentTime;
      var osc = audio.ctx.createOscillator();
      var gain = audio.ctx.createGain();
      osc.type = type || "square";
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      gain.gain.setValueAtTime(vol || 0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(audio.ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (err) { /* sound is best-effort */ }
  };

  audio.jump = function playJump() { audio.tone(320, 0.16, "square", 0.10, 640); };
  audio.doubleJump = function playDoubleJump() { audio.tone(480, 0.14, "square", 0.10, 920); };
  audio.pickupCorn = function playPickupCorn() {
    audio.tone(660, 0.08, "sine", 0.14);
    setTimeout(function () { audio.tone(990, 0.10, "sine", 0.12); }, 60);
  };
  audio.pickupFeather = function playPickupFeather() { audio.tone(880, 0.12, "triangle", 0.12, 1320); };
  audio.hit = function playHit() { audio.tone(160, 0.25, "sawtooth", 0.16, 60); };
  audio.caught = function playCaught() {
    audio.tone(220, 0.3, "sawtooth", 0.16, 110);
    setTimeout(function () { audio.tone(147, 0.5, "sawtooth", 0.14, 55); }, 220);
  };
  audio.escaped = function playEscaped() {
    var notes = [523, 659, 784, 1047];
    notes.forEach(function (freq, i) {
      setTimeout(function () { audio.tone(freq, 0.22, "triangle", 0.14); }, i * 130);
    });
  };
  audio.milestone = function playMilestone() { audio.tone(784, 0.12, "triangle", 0.12, 1047); };
  audio.toggleMute = function toggleMute() {
    audio.muted = !audio.muted;
    return audio.muted;
  };

  return audio;
};
