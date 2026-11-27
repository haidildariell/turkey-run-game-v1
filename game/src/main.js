// Turkey Run — game loop, states, collisions and deterministic screenshot modes.
var TR = window.TR || (window.TR = {});

(function startTurkeyRun() {
  var cfg = TR.CONFIG;
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var params = new URLSearchParams(window.location.search);
  var shot = params.get("shot") || "";
  var shotMode = shot === "start" || shot === "play" || shot === "end";
  var seed = shotMode ? 1337 : (Date.now() % 2147483647);
  var rng = TR.createSeededRandom(seed);

  var input = TR.createInput(canvas);
  var audio = TR.createAudio();
  var particles = TR.createParticles();
  var turkey = TR.createTurkey(cfg);
  var farmer = TR.createFarmer(cfg);
  var hazards = TR.createHazards(cfg, rng);
  var world = TR.createWorld(cfg);

  var game = {
    state: "title",
    score: 0,
    distance: 0,
    lives: cfg.startLives,
    speed: cfg.baseSpeed,
    level: 1,
    corn: 0,
    feathers: 0,
    best: 0,
    time: 0,
    scroll: 0,
    banner: "",
    bannerTimer: 0,
    flash: 0,
    shake: 0,
    invincible: 0,
    combo: TR.createCombo(),
    turkey: turkey,
    farmer: farmer,
    muted: false
  };

  function currentSpeed() {
    return Math.min(cfg.maxSpeed, cfg.baseSpeed + game.distance * cfg.speedRampPerMeter);
  }

  function resetRun() {
    game.state = "play";
    game.score = 0;
    game.distance = 0;
    game.lives = cfg.startLives;
    game.speed = cfg.baseSpeed;
    game.level = 1;
    game.corn = 0;
    game.feathers = 0;
    game.banner = "";
    game.bannerTimer = 0;
    game.flash = 0;
    game.shake = 0;
    game.invincible = 0;
    game.combo.reset();
    turkey.reset();
    farmer.reset();
    hazards.reset();
    particles.clear();
    rng = TR.createSeededRandom(shotMode ? 1337 : (Date.now() % 2147483647));
    hazards = TR.createHazards(cfg, rng);
  }

  function boxesOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function onHitTurkey(it) {
    if (game.invincible > 0) return;
    game.lives -= 1;
    game.invincible = 70;
    game.flash = 14;
    game.shake = 12;
    game.combo.breakChain();
    particles.burstFeathers(turkey.x, turkey.y - 50, 16);
    audio.hit();
    farmer.angry = 50;
    if (game.lives <= 0) {
      endRun(false);
    }
  }

  function onPickup(it) {
    var mult = game.combo.addPickup();
    if (it.kind === "corn") {
      game.corn += 1;
      game.score += game.combo.scoreFor(cfg.cornScore);
      audio.pickupCorn();
    } else {
      game.feathers += 1;
      game.score += game.combo.scoreFor(cfg.featherScore);
      audio.pickupFeather();
    }
    if (mult >= 2) game.banner = "COMBO x" + game.combo.count + " — x" + mult + " POINTS!";
    if (mult >= 2) game.bannerTimer = 70;
    particles.burstCornSparkle(it.x, it.y);
  }

  function endRun(escaped) {
    game.state = escaped ? "escaped" : "caught";
    if (game.score > game.best) game.best = game.score;
    if (escaped) audio.escaped();
    else audio.caught();
  }

  function checkCollisions() {
    var tb = turkey.hitbox();
    var items = hazards.items;
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i];
      if (it.hit) continue;
      var hb = hazards.hitboxOf(it);
      if (boxesOverlap(tb, hb)) {
        it.hit = true;
        if (it.kind === "oven" || it.kind === "knife") {
          if (it.kind === "oven") particles.burstFire(it.x, it.y - 60);
          onHitTurkey(it);
        } else {
          onPickup(it);
        }
        items.splice(i, 1);
      }
    }
    if (game.state === "play" && farmer.gapTo(turkey.x) < cfg.farmerCatchGap) {
      endRun(false);
    }
  }

  function updatePlay() {
    game.time += 1;
    game.speed = currentSpeed();
    game.distance += Math.round(game.speed * 0.24);
    game.score += cfg.meterScore * Math.round(game.speed * 0.24);
    game.level = 1 + Math.floor(game.distance / 750);
    game.scroll += game.speed;
    if (game.invincible > 0) game.invincible -= 1;
    if (game.flash > 0) game.flash -= 1;
    if (game.shake > 0) game.shake -= 1;
    if (game.bannerTimer > 0) game.bannerTimer -= 1;
    if (game.combo.timer > 0) game.combo.tick();
    var milestone = Math.floor(game.distance / cfg.milestoneEvery);
    var prevMilestone = Math.floor((game.distance - game.speed) / cfg.milestoneEvery);
    if (milestone > prevMilestone && game.distance > 0) {
      game.banner = game.distance + " m — " + world.stageFor(game.distance).name + "!";
      game.bannerTimer = 110;
      audio.milestone();
    }
    if (input.consumeJump()) turkey.jump(audio);
    turkey.update(input.duckHeld, game.speed);
    farmer.update(turkey.x, cfg.startLives - game.lives, game.speed, 1);
    hazards.update(game.speed, game.distance);
    particles.update();
    if (turkey.onGround && game.time % 14 === 0) particles.puffDust(turkey.x - 20, cfg.groundY + 2);
    checkCollisions();
    if (game.distance >= cfg.escapeDistance) endRun(true);
  }

  function updateTitle() {
    game.time += 1;
    game.scroll += 1.2;
    turkey.runPhase += 0.05;
    farmer.runPhase += 0.05;
    particles.update();
    if (input.consumeStart()) {
      audio.unlock();
      resetRun();
    }
  }

  function updateEnd() {
    game.time += 1;
    particles.update();
    if (input.consumeRestart()) resetRun();
    if (input.clicked) { input.clearClick(); resetRun(); }
  }

  function render() {
    ctx.save();
    if (game.shake > 0) {
      ctx.translate((Math.random() - 0.5) * game.shake, (Math.random() - 0.5) * game.shake);
    }
    world.draw(ctx, game.scroll, game.distance, game.time, game.state);
    hazards.draw(ctx, game.time);
    particles.draw(ctx);
    if (game.state === "title") {
      turkey.draw(ctx, game.time);
      farmer.draw(ctx);
      TR.drawTitle(ctx, game);
    } else if (game.state === "play") {
      if (game.invincible <= 0 || Math.floor(game.time / 4) % 2 === 0) turkey.draw(ctx, game.time);
      farmer.draw(ctx);
      TR.drawHud(ctx, game);
    } else {
      if (game.state === "caught") {
        farmer.drawGrab(ctx, turkey.x, turkey.y);
        turkey.draw(ctx, game.time);
      } else {
        turkey.draw(ctx, game.time);
        farmer.draw(ctx);
      }
      TR.drawEnd(ctx, game);
    }
    if (game.flash > 0) {
      ctx.fillStyle = "rgba(255,40,30," + (game.flash / 40) + ")";
      ctx.fillRect(0, 0, cfg.width, cfg.height);
    }
    ctx.restore();
  }

  function tick() {
    if (input.consumeMute()) {
      game.muted = audio.toggleMute();
    }
    if (game.state === "title") updateTitle();
    else if (game.state === "play") updatePlay();
    else updateEnd();
    render();
    if (!shotMode) requestAnimationFrame(tick);
  }

  // Deterministic screenshot setups: fixed seed, fixed frame, no live loop.
  function setupShot() {
    if (shot === "start") {
      game.state = "title";
      game.time = 40;
      game.scroll = 300;
      turkey.y = cfg.groundY;
      farmer.x = 120;
      render();
    } else if (shot === "play") {
      resetRun();
      hazards.seedScene();
      // Simulate a lively mid-run: turkey mid-jump over the oven, farmer close.
      for (var i = 0; i < 150; i++) {
        game.time += 1;
        game.speed = currentSpeed();
        game.distance += Math.round(game.speed * 0.24);
        game.score += cfg.meterScore * Math.round(game.speed * 0.24);
        game.scroll += game.speed;
        turkey.update(false, game.speed);
        farmer.update(turkey.x, 1, game.speed, 1);
        particles.update();
      }
      game.distance = 1240;
      game.score = 1840;
      game.corn = 6;
      game.feathers = 3;
      game.lives = 2;
      game.level = 2;
      game.combo.count = 4;
      game.combo.timer = 120;
      game.banner = "1000 m — THE CORNFIELD!";
      game.bannerTimer = 80;
      turkey.y = cfg.groundY - 96;
      turkey.vy = -6;
      turkey.onGround = false;
      farmer.x = 130;
      particles.burstCornSparkle(560, cfg.groundY - 60);
      render();
    } else if (shot === "end") {
      resetRun();
      game.state = "caught";
      game.score = 1250;
      game.distance = 1840;
      game.corn = 5;
      game.feathers = 2;
      game.best = 1250;
      game.lives = 0;
      game.level = 3;
      game.time = 30;
      turkey.y = cfg.groundY;
      farmer.x = 190;
      particles.burstFeathers(turkey.x, turkey.y - 50, 14);
      render();
    }
  }

  if (shotMode) {
    setupShot();
  } else {
    requestAnimationFrame(tick);
  }
})();
