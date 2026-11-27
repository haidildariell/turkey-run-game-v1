// Turkey Run — feather bursts, corn sparkles and dust puffs.
var TR = window.TR || (window.TR = {});

TR.createParticles = function createParticles() {
  var parts = [];

  function spawnParticle(x, y, vx, vy, life, size, color, shape) {
    parts.push({ x: x, y: y, vx: vx, vy: vy, life: life, maxLife: life, size: size, color: color, shape: shape || "dot", rot: 0, vr: (Math.random() - 0.5) * 0.3 });
  }

  return {
    burstFeathers: function burstFeathers(x, y, count) {
      for (var i = 0; i < count; i++) {
        spawnParticle(
          x, y,
          (Math.random() - 0.5) * 7, -Math.random() * 5 - 1,
          34 + Math.random() * 22, 5 + Math.random() * 5,
          i % 2 ? "#e8a33d" : "#fff3d6", "feather"
        );
      }
    },
    burstCornSparkle: function burstCornSparkle(x, y) {
      for (var i = 0; i < 10; i++) {
        spawnParticle(x, y, (Math.random() - 0.5) * 4, -Math.random() * 3, 18 + Math.random() * 10, 3 + Math.random() * 3, "#ffd23f", "star");
      }
    },
    puffDust: function puffDust(x, y) {
      spawnParticle(x, y, -1.5 - Math.random(), -0.6, 20, 7 + Math.random() * 4, "rgba(201,138,63,0.55)", "dot");
    },
    burstFire: function burstFire(x, y) {
      for (var i = 0; i < 12; i++) {
        spawnParticle(x, y, (Math.random() - 0.5) * 5, -Math.random() * 6 - 1, 16 + Math.random() * 14, 4 + Math.random() * 5, i % 2 ? "#ff6b1a" : "#ffd23f", "dot");
      }
    },
    update: function updateParticles() {
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.vx *= 0.985;
        p.rot += p.vr;
        p.life -= 1;
        if (p.life <= 0 || p.y > 720) parts.splice(i, 1);
      }
    },
    draw: function drawParticles(ctx) {
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        var alpha = Math.max(0, p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === "feather") {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === "star") {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    },
    clear: function clearParticles() { parts.length = 0; }
  };
};
