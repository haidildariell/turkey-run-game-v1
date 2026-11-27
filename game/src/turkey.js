// Turkey Run — the hero turkey: physics, drawing and hitbox.
var TR = window.TR || (window.TR = {});

TR.createTurkey = function createTurkey(cfg) {
  var turkey = {
    x: cfg.turkeyX,
    y: cfg.groundY,
    vy: 0,
    onGround: true,
    jumpsUsed: 0,
    ducking: false,
    runPhase: 0,
    squash: 0,
    blink: 0
  };

  turkey.reset = function resetTurkey() {
    turkey.y = cfg.groundY;
    turkey.vy = 0;
    turkey.onGround = true;
    turkey.jumpsUsed = 0;
    turkey.ducking = false;
    turkey.runPhase = 0;
    turkey.squash = 0;
  };

  turkey.jump = function turkeyJump(audio) {
    if (turkey.onGround) {
      turkey.vy = cfg.jumpVelocity;
      turkey.onGround = false;
      turkey.jumpsUsed = 1;
      turkey.squash = -0.25;
      if (audio) audio.jump();
      return true;
    }
    if (turkey.jumpsUsed < 2) {
      turkey.vy = cfg.doubleJumpVelocity;
      turkey.jumpsUsed = 2;
      if (audio) audio.doubleJump();
      return true;
    }
    return false;
  };

  turkey.update = function updateTurkey(duckHeld, speed) {
    turkey.ducking = duckHeld && turkey.onGround;
    turkey.vy += cfg.gravity;
    turkey.y += turkey.vy;
    if (turkey.y >= cfg.groundY) {
      turkey.y = cfg.groundY;
      turkey.vy = 0;
      if (!turkey.onGround) turkey.squash = 0.22;
      turkey.onGround = true;
      turkey.jumpsUsed = 0;
    }
    turkey.runPhase += speed * 0.045;
    turkey.squash *= 0.86;
    if (turkey.blink > 0) turkey.blink -= 1;
  };

  turkey.height = function turkeyHeight() {
    if (turkey.ducking) return 52;
    return 92;
  };

  turkey.hitbox = function turkeyHitbox() {
    var h = turkey.height();
    return { x: turkey.x - 26, y: turkey.y - h, w: 58, h: h };
  };

  turkey.draw = function drawTurkey(ctx, time) {
    var P = TR.PALETTE;
    var h = turkey.height();
    var legSwing = turkey.onGround ? Math.sin(turkey.runPhase) * 10 : 6;
    var bob = turkey.onGround ? Math.abs(Math.sin(turkey.runPhase)) * -3 : 0;
    var scaleY = 1 + turkey.squash;
    ctx.save();
    ctx.translate(turkey.x, turkey.y + bob);
    ctx.scale(1, scaleY);
    // tail fan
    ctx.fillStyle = P.featherBrown;
    for (var f = -2; f <= 2; f++) {
      ctx.save();
      ctx.translate(-26, -h + 26);
      ctx.rotate(f * 0.34 - 0.5);
      ctx.beginPath();
      ctx.ellipse(0, -26, 9, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = P.featherGold;
      ctx.beginPath();
      ctx.ellipse(0, -44, 4, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = P.featherBrown;
      ctx.restore();
    }
    // legs
    ctx.strokeStyle = "#e8912d";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-6, -22);
    ctx.lineTo(-6 + legSwing, 0);
    ctx.moveTo(6, -22);
    ctx.lineTo(6 - legSwing, 0);
    ctx.stroke();
    // body
    ctx.fillStyle = P.turkeyBody;
    ctx.beginPath();
    ctx.ellipse(0, -h + 42, 34, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.turkeyBelly;
    ctx.beginPath();
    ctx.ellipse(6, -h + 48, 22, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    // wing
    ctx.fillStyle = "#6e4423";
    ctx.beginPath();
    ctx.ellipse(-4, -h + 44, 20, 12, -0.5 + Math.sin(turkey.runPhase * 2) * 0.12, 0, Math.PI * 2);
    ctx.fill();
    // head + neck
    ctx.fillStyle = P.turkeyHead;
    ctx.beginPath();
    ctx.ellipse(24, -h + 12, 11, 20, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(30, -h + 2, 13, 0, Math.PI * 2);
    ctx.fill();
    // beak
    ctx.fillStyle = P.turkeyBeak;
    ctx.beginPath();
    ctx.moveTo(40, -h + 0);
    ctx.lineTo(54, -h + 4);
    ctx.lineTo(40, -h + 9);
    ctx.closePath();
    ctx.fill();
    // wattle
    ctx.fillStyle = P.turkeyWattle;
    ctx.beginPath();
    ctx.ellipse(38, -h + 12, 4, 8, 0.3, 0, Math.PI * 2);
    ctx.fill();
    // eye (wide, panicked)
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(33, -h - 1, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1a1a1a";
    ctx.beginPath();
    ctx.arc(35, -h - 1, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // little red snood
    ctx.fillStyle = P.turkeyWattle;
    ctx.beginPath();
    ctx.ellipse(30, -h - 12, 3, 7, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  return turkey;
};
