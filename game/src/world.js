// Turkey Run — autumn world: sky, sun, hills, fences, barns, falling leaves.
var TR = window.TR || (window.TR = {});

TR.createWorld = function createWorld(cfg) {
  var leaves = [];
  for (var i = 0; i < 26; i++) {
    leaves.push({
      x: Math.random() * 1280, y: Math.random() * 420,
      s: 5 + Math.random() * 7, v: 0.6 + Math.random() * 1.1,
      sway: Math.random() * 6.28, c: ["#e8722a", "#c0392b", "#f1c40f"][i % 3]
    });
  }

  function stageFor(distance) {
    var stage = TR.STAGES[0];
    for (var i = 0; i < TR.STAGES.length; i++) {
      if (distance >= TR.STAGES[i].from) stage = TR.STAGES[i];
    }
    return stage;
  }

  function drawHills(ctx, scroll, color, baseY, amp, freq) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, cfg.height);
    for (var x = 0; x <= cfg.width; x += 16) {
      var y = baseY + Math.sin((x + scroll) * freq) * amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(cfg.width, cfg.height);
    ctx.closePath();
    ctx.fill();
  }

  function drawBarn(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "#a93226";
    ctx.fillRect(-60, -70, 120, 70);
    ctx.fillStyle = "#7b241c";
    ctx.beginPath();
    ctx.moveTo(-70, -70);
    ctx.lineTo(0, -110);
    ctx.lineTo(70, -70);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f5f0dc";
    ctx.fillRect(-22, -52, 44, 52);
    ctx.strokeStyle = "#7b241c";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-22, -52); ctx.lineTo(22, 0);
    ctx.moveTo(22, -52); ctx.lineTo(-22, 0);
    ctx.stroke();
    ctx.restore();
  }

  function drawPumpkin(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "#e8722a";
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d35400";
    ctx.beginPath();
    ctx.ellipse(-8, 0, 8, 15, 0, 0, Math.PI * 2);
    ctx.ellipse(8, 0, 8, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#27ae60";
    ctx.fillRect(-3, -22, 6, 10);
    ctx.restore();
  }

  function drawFence(ctx, scroll) {
    var P = TR.PALETTE;
    ctx.fillStyle = P.fence;
    var start = -(scroll % 90);
    for (var x = start; x < cfg.width + 90; x += 90) {
      ctx.fillRect(x, cfg.groundY - 52, 8, 52);
      ctx.fillRect(x + 40, cfg.groundY - 52, 8, 52);
    }
    ctx.fillRect(0, cfg.groundY - 48, cfg.width, 6);
    ctx.fillRect(0, cfg.groundY - 28, cfg.width, 6);
  }

  return {
    stageFor: stageFor,
    draw: function drawWorld(ctx, scroll, distance, time, state) {
      var P = TR.PALETTE;
      var stage = stageFor(distance);
      var sky = ctx.createLinearGradient(0, 0, 0, cfg.groundY);
      sky.addColorStop(0, stage.sky[0]);
      sky.addColorStop(0.55, stage.sky[1]);
      sky.addColorStop(1, stage.sky[2]);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, cfg.width, cfg.groundY + 4);
      // sun
      ctx.fillStyle = P.sun;
      ctx.beginPath();
      ctx.arc(1080, 110, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,217,77,0.35)";
      ctx.beginPath();
      ctx.arc(1080, 110, 72, 0, Math.PI * 2);
      ctx.fill();
      // clouds
      ctx.fillStyle = "rgba(255,243,214,0.85)";
      var cloudX = 1280 - ((scroll * 0.1 + time * 2) % 1400);
      ctx.beginPath();
      ctx.ellipse(cloudX, 90, 70, 20, 0, 0, Math.PI * 2);
      ctx.ellipse(cloudX + 40, 78, 46, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cloudX - 500, 150, 60, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      // hills + barn + pumpkins
      drawHills(ctx, scroll * 0.2, P.hillFar, 470, 26, 0.004);
      var barnX = 1280 - ((scroll * 0.35) % 1500);
      drawBarn(ctx, barnX, 470, 1);
      drawHills(ctx, scroll * 0.45, P.hillNear, 540, 18, 0.006);
      var pkX = 1280 - ((scroll * 0.6 + 300) % 1100);
      drawPumpkin(ctx, pkX, cfg.groundY - 12, 1);
      drawPumpkin(ctx, pkX - 420, cfg.groundY - 10, 0.7);
      // ground
      ctx.fillStyle = P.ground;
      ctx.fillRect(0, cfg.groundY, cfg.width, cfg.height - cfg.groundY);
      ctx.fillStyle = P.groundTop;
      ctx.fillRect(0, cfg.groundY, cfg.width, 10);
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      var dashStart = -(scroll % 64);
      for (var d = dashStart; d < cfg.width; d += 64) {
        ctx.fillRect(d, cfg.groundY + 46, 34, 5);
      }
      drawFence(ctx, scroll);
      // falling leaves
      for (var i = 0; i < leaves.length; i++) {
        var leaf = leaves[i];
        leaf.y += leaf.v;
        leaf.x += Math.sin(time * 0.02 + leaf.sway) * 0.7;
        if (leaf.y > cfg.groundY) { leaf.y = -12; leaf.x = Math.random() * 1280; }
        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(Math.sin(time * 0.05 + leaf.sway) * 0.8);
        ctx.fillStyle = leaf.c;
        ctx.beginPath();
        ctx.ellipse(0, 0, leaf.s, leaf.s * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // stage sign
      if (state === "play") {
        ctx.fillStyle = "rgba(43,22,8,0.55)";
        ctx.fillRect(18, 96, 250, 34);
        ctx.fillStyle = "#ffe9b0";
        ctx.font = "bold 17px Georgia, serif";
        ctx.textAlign = "left";
        ctx.fillText("📍 " + stage.name, 30, 119);
      }
    }
  };
};
