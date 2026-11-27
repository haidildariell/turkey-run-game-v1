// Turkey Run — ovens, carving knives, corn and feathers: spawn, move, collide, draw.
var TR = window.TR || (window.TR = {});

TR.createHazards = function createHazards(cfg, rng) {
  var hazards = {
    items: [],
    nextSpawnX: 900,
    spawnClock: 0
  };

  function spawnPattern(x) {
    var roll = rng();
    var kind;
    if (roll < 0.34) kind = "oven";
    else if (roll < 0.62) kind = "knife";
    else if (roll < 0.80) kind = "cornRow";
    else kind = "featherArc";
    if (kind === "oven") {
      hazards.items.push({ kind: "oven", x: x, y: cfg.groundY, w: 84, h: 96, hit: false, flicker: rng() * 6 });
    } else if (kind === "knife") {
      var low = rng() < 0.5;
      hazards.items.push({
        kind: "knife", x: x, y: low ? cfg.groundY - 150 : cfg.groundY - 235,
        w: 96, h: 34, hit: false, spin: 0, falling: !low, vy: low ? 0 : 2.5, baseY: low ? cfg.groundY - 150 : cfg.groundY - 235
      });
    } else if (kind === "cornRow") {
      for (var i = 0; i < 3; i++) {
        hazards.items.push({ kind: "corn", x: x + i * 64, y: cfg.groundY - 46 - (i === 1 ? 42 : 0), w: 40, h: 52, hit: false, bob: rng() * 6 });
      }
    } else {
      for (var j = 0; j < 3; j++) {
        hazards.items.push({ kind: "feather", x: x + j * 60, y: cfg.groundY - 120 - Math.sin(j * 1.1) * 46, w: 36, h: 40, hit: false, bob: rng() * 6 });
      }
    }
  }

  hazards.reset = function resetHazards() {
    hazards.items.length = 0;
    hazards.nextSpawnX = 900;
    hazards.spawnClock = 0;
  };

  hazards.seedScene = function seedScene() {
    // Fixed busy scene for the play screenshot: oven, knife, corn, feather.
    hazards.items.length = 0;
    hazards.items.push({ kind: "oven", x: 720, y: cfg.groundY, w: 84, h: 96, hit: false, flicker: 2 });
    hazards.items.push({ kind: "knife", x: 860, y: cfg.groundY - 150, w: 96, h: 34, hit: false, spin: 0.4, falling: false, vy: 0, baseY: cfg.groundY - 150 });
    hazards.items.push({ kind: "corn", x: 560, y: cfg.groundY - 46, w: 40, h: 52, hit: false, bob: 1 });
    hazards.items.push({ kind: "corn", x: 624, y: cfg.groundY - 88, w: 40, h: 52, hit: false, bob: 3 });
    hazards.items.push({ kind: "feather", x: 1120, y: cfg.groundY - 150, w: 36, h: 40, hit: false, bob: 2 });
    hazards.items.push({ kind: "oven", x: 1180, y: cfg.groundY, w: 84, h: 96, hit: false, flicker: 4 });
    hazards.nextSpawnX = 1500;
  };

  hazards.update = function updateHazards(speed, distance) {
    for (var i = hazards.items.length - 1; i >= 0; i--) {
      var it = hazards.items[i];
      it.x -= speed;
      if (it.kind === "knife" && it.falling) {
        it.y += it.vy;
        it.vy += 0.12;
        it.spin += 0.05;
        if (it.y > cfg.groundY - 60) { it.y = cfg.groundY - 60; it.vy = 0; it.falling = false; }
      }
      if (it.kind === "corn" || it.kind === "feather") it.bob += 0.08;
      if (it.x < -160) hazards.items.splice(i, 1);
    }
    hazards.nextSpawnX -= speed;
    if (hazards.nextSpawnX <= 0) {
      var gap = cfg.spawnGapMin + rng() * (cfg.spawnGapMax - cfg.spawnGapMin);
      gap = Math.max(220, gap - distance * 0.012);
      spawnPattern(1280 + 80);
      hazards.nextSpawnX = gap;
    }
  };

  hazards.hitboxOf = function hitboxOf(it) {
    if (it.kind === "oven") return { x: it.x - 34, y: it.y - it.h + 14, w: 68, h: it.h - 14 };
    if (it.kind === "knife") return { x: it.x - 44, y: it.y - 12, w: 88, h: 24 };
    if (it.kind === "corn") return { x: it.x - 18, y: it.y - 24, w: 36, h: 48 };
    return { x: it.x - 15, y: it.y - 18, w: 30, h: 36 };
  };

  hazards.draw = function drawHazards(ctx, time) {
    var P = TR.PALETTE;
    for (var i = 0; i < hazards.items.length; i++) {
      var it = hazards.items[i];
      if (it.kind === "oven") {
        var flame = 8 + Math.sin(time * 0.3 + it.flicker) * 4;
        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.fillStyle = "rgba(255,107,26,0.25)";
        ctx.beginPath();
        ctx.ellipse(0, -40, 62, 58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = P.ovenBody;
        ctx.fillRect(-42, -96, 84, 96);
        ctx.fillStyle = "#2a2a2a";
        ctx.fillRect(-42, -96, 84, 10);
        ctx.fillStyle = P.ovenFire;
        ctx.beginPath();
        ctx.moveTo(-26, -58);
        ctx.quadraticCurveTo(-26, -58 - flame - 14, -13, -58 - flame);
        ctx.quadraticCurveTo(0, -58 - flame - 18, 13, -58 - flame);
        ctx.quadraticCurveTo(26, -58 - flame - 14, 26, -58);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = P.ovenGlow;
        ctx.beginPath();
        ctx.ellipse(0, -52, 14, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#c0392b";
        ctx.lineWidth = 4;
        ctx.strokeRect(-30, -34, 60, 26);
        ctx.fillStyle = "#fff3d6";
        ctx.font = "bold 13px Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText("HOT!", 0, -16);
        ctx.restore();
      } else if (it.kind === "knife") {
        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.rotate(it.spin);
        ctx.fillStyle = P.knifeBlade;
        ctx.beginPath();
        ctx.moveTo(-48, -12);
        ctx.lineTo(22, -12);
        ctx.lineTo(48, 0);
        ctx.lineTo(22, 12);
        ctx.lineTo(-48, 12);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = P.knifeHandle;
        ctx.fillRect(-48, -10, 20, 20);
        ctx.fillStyle = "#2b1608";
        ctx.font = "bold 11px Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText("!", 38, 4);
        ctx.restore();
      } else if (it.kind === "corn") {
        var bobY = Math.sin(it.bob) * 4;
        ctx.save();
        ctx.translate(it.x, it.y + bobY);
        ctx.fillStyle = P.cornGreen;
        ctx.beginPath();
        ctx.ellipse(-12, 8, 8, 18, 0.4, 0, Math.PI * 2);
        ctx.ellipse(12, 8, 8, 18, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = P.cornYellow;
        ctx.beginPath();
        ctx.ellipse(0, -4, 13, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#d4a017";
        for (var r = -1; r <= 1; r++) {
          ctx.fillRect(-9, -14 + r * 10, 18, 2);
        }
        ctx.restore();
      } else {
        var fBob = Math.sin(it.bob) * 5;
        ctx.save();
        ctx.translate(it.x, it.y + fBob);
        ctx.rotate(Math.sin(it.bob * 0.7) * 0.3);
        ctx.fillStyle = "#fff3d6";
        ctx.beginPath();
        ctx.ellipse(0, 0, 8, 17, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = P.featherGold;
        ctx.beginPath();
        ctx.ellipse(0, -8, 3.5, 9, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#c98a3f";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-4, 12);
        ctx.lineTo(6, -14);
        ctx.stroke();
        ctx.restore();
      }
    }
  };

  return hazards;
};
