// Turkey Run — HUD, title screen, end screens and banners.
var TR = window.TR || (window.TR = {});

TR.drawHud = function drawHud(ctx, game) {
  var P = TR.PALETTE;
  var cfg = TR.CONFIG;
  ctx.save();
  // top bar
  ctx.fillStyle = P.hudPanel;
  ctx.beginPath();
  ctx.roundRect(14, 12, 560, 66, 14);
  ctx.fill();
  ctx.fillStyle = P.hudText;
  ctx.font = "bold 26px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("SCORE  " + game.score, 30, 42);
  ctx.font = "bold 20px Georgia, serif";
  ctx.fillStyle = P.hudAccent;
  ctx.fillText(game.distance + " m", 30, 66);
  // hearts
  for (var i = 0; i < cfg.startLives; i++) {
    var hx = 420 + i * 46;
    var hy = 44;
    ctx.fillStyle = i < game.lives ? "#ff3b30" : "rgba(255,255,255,0.25)";
    ctx.beginPath();
    ctx.moveTo(hx, hy + 10);
    ctx.bezierCurveTo(hx - 16, hy - 6, hx - 8, hy - 18, hx, hy - 8);
    ctx.bezierCurveTo(hx + 8, hy - 18, hx + 16, hy - 6, hx, hy + 10);
    ctx.fill();
  }
  // farmer proximity warning
  var gap = game.farmer.gapTo(game.turkey.x);
  if (gap < 150) {
    ctx.fillStyle = gap < 100 ? P.danger : P.hudAccent;
    ctx.font = "bold 24px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("⚠ FARMER GUS IS RIGHT BEHIND YOU!", 640, 112);
  }
  // combo badge (drawn when a combo is active)
  if (game.combo && game.combo.count >= 2) {
    ctx.fillStyle = P.hudAccent;
    ctx.font = "bold 22px Georgia, serif";
    ctx.textAlign = "right";
    ctx.fillText(game.combo.label(), 1266, 42);
  }
  // milestone banner
  if (game.banner && game.bannerTimer > 0) {
    var alpha = Math.min(1, game.bannerTimer / 20);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(43,22,8,0.8)";
    var bw = ctx.measureText(game.banner).width + 60;
    ctx.beginPath();
    ctx.roundRect(640 - bw / 2, 150, bw, 52, 12);
    ctx.fill();
    ctx.fillStyle = P.hudAccent;
    ctx.font = "bold 28px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(game.banner, 640, 186);
    ctx.restore();
  }
  // speed / level line
  ctx.fillStyle = P.hudText;
  ctx.font = "16px Georgia, serif";
  ctx.textAlign = "right";
  ctx.fillText("LEVEL " + game.level + "  •  SPEED " + game.speed.toFixed(1), 1266, 66);
  ctx.restore();
};

TR.drawTitle = function drawTitle(ctx, game) {
  var P = TR.PALETTE;
  ctx.save();
  ctx.fillStyle = "rgba(43,22,8,0.45)";
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = "center";
  // title
  ctx.fillStyle = "#ffd23f";
  ctx.font = "bold 96px Georgia, serif";
  ctx.strokeStyle = "#7a2d0e";
  ctx.lineWidth = 10;
  ctx.strokeText(TR.MESSAGES.title, 640, 190);
  ctx.fillText(TR.MESSAGES.title, 640, 190);
  ctx.fillStyle = "#fff3d6";
  ctx.font = "bold 40px Georgia, serif";
  ctx.fillText(TR.MESSAGES.subtitle, 640, 248);
  ctx.fillStyle = "#ffe9b0";
  ctx.font = "20px Georgia, serif";
  ctx.fillText(TR.MESSAGES.tagline, 640, 292);
  // how to play panel
  ctx.fillStyle = P.hudPanel;
  ctx.beginPath();
  ctx.roundRect(390, 330, 500, 150, 16);
  ctx.fill();
  ctx.fillStyle = "#ffe9b0";
  ctx.font = "bold 22px Georgia, serif";
  ctx.fillText("HOW TO PLAY", 640, 364);
  ctx.font = "19px Georgia, serif";
  ctx.fillText("SPACE / CLICK — jump (twice for double jump)", 640, 396);
  ctx.fillText("DOWN / S — duck under the carving knife", 640, 424);
  ctx.fillText("Dodge the OVEN and the KNIFE — grab CORN", 640, 452);
  ctx.fillText("3 hits and Farmer Gus catches you!", 640, 474);
  // blinking start prompt
  if (Math.floor(game.time / 30) % 2 === 0) {
    ctx.fillStyle = "#ffd23f";
    ctx.font = "bold 30px Georgia, serif";
    ctx.fillText("▶  CLICK OR PRESS ENTER TO RUN  ◀", 640, 560);
  }
  ctx.fillStyle = "#f3d9a4";
  ctx.font = "16px Georgia, serif";
  ctx.fillText("Survive 3000 m through farmyard, cornfield and kitchen to ESCAPE!", 640, 610);
  ctx.restore();
};

TR.drawEnd = function drawEnd(ctx, game) {
  var P = TR.PALETTE;
  var escaped = game.state === "escaped";
  ctx.save();
  ctx.fillStyle = escaped ? "rgba(20,60,20,0.55)" : "rgba(60,10,5,0.55)";
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = "center";
  ctx.fillStyle = escaped ? "#7be495" : "#ff6b5e";
  ctx.font = "bold 110px Georgia, serif";
  ctx.strokeStyle = "#2b1608";
  ctx.lineWidth = 10;
  var big = escaped ? TR.MESSAGES.escaped : TR.MESSAGES.caught;
  ctx.strokeText(big, 640, 250);
  ctx.fillText(big, 640, 250);
  ctx.fillStyle = "#fff3d6";
  ctx.font = "bold 28px Georgia, serif";
  ctx.fillText(escaped ? TR.MESSAGES.escapedSub : TR.MESSAGES.caughtSub, 640, 310);
  // score panel
  ctx.fillStyle = P.hudPanel;
  ctx.beginPath();
  ctx.roundRect(400, 350, 480, 170, 16);
  ctx.fill();
  ctx.fillStyle = P.hudAccent;
  ctx.font = "bold 30px Georgia, serif";
  ctx.fillText("FINAL SCORE  " + game.score, 640, 398);
  ctx.fillStyle = "#ffe9b0";
  ctx.font = "22px Georgia, serif";
  ctx.fillText("Distance: " + game.distance + " m   •   Corn: " + game.corn + "   •   Feathers: " + game.feathers, 640, 436);
  ctx.fillText("Best: " + game.best + "   •   Level reached: " + game.level, 640, 470);
  if (Math.floor(game.time / 30) % 2 === 0) {
    ctx.fillStyle = "#ffd23f";
    ctx.font = "bold 28px Georgia, serif";
    ctx.fillText("PRESS R OR CLICK TO RUN AGAIN", 640, 590);
  }
  ctx.restore();
};
