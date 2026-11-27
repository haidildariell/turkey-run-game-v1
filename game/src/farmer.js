// Turkey Run — Farmer Gus: the chaser who never stops coming.
var TR = window.TR || (window.TR = {});

TR.createFarmer = function createFarmer(cfg) {
  var farmer = {
    x: 40,
    y: cfg.groundY,
    runPhase: 0,
    angry: 0,
    grab: 0
  };

  farmer.reset = function resetFarmer() {
    farmer.x = 40;
    farmer.y = cfg.groundY;
    farmer.runPhase = 0;
    farmer.angry = 0;
    farmer.grab = 0;
  };

  // The farmer eases toward the turkey; every hit lets him close in.
  farmer.update = function updateFarmer(turkeyX, hits, speed, dt) {
    var target = turkeyX - 210 + hits * 58;
    farmer.x += (target - farmer.x) * 0.02;
    farmer.x += speed * 0.12 * dt;
    farmer.runPhase += speed * 0.06;
    if (farmer.angry > 0) farmer.angry -= 1;
  };

  farmer.gapTo = function gapToTurkey(turkeyX) {
    return turkeyX - farmer.x;
  };

  farmer.draw = function drawFarmer(ctx) {
    var P = TR.PALETTE;
    var legSwing = Math.sin(farmer.runPhase) * 12;
    var armSwing = Math.sin(farmer.runPhase) * 10;
    ctx.save();
    ctx.translate(farmer.x, farmer.y);
    // shadow
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 46, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // legs (overalls)
    ctx.strokeStyle = P.farmerPants;
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-8, -58);
    ctx.lineTo(-8 + legSwing, 0);
    ctx.moveTo(8, -58);
    ctx.lineTo(8 - legSwing, 0);
    ctx.stroke();
    // boots
    ctx.fillStyle = "#3a2410";
    ctx.fillRect(-14 + legSwing, -8, 18, 9);
    ctx.fillRect(2 - legSwing, -8, 18, 9);
    // body: plaid shirt + apron
    ctx.fillStyle = P.farmerShirt;
    ctx.fillRect(-24, -118, 48, 62);
    ctx.fillStyle = "#c0392b";
    ctx.fillRect(-24, -100, 48, 6);
    ctx.fillRect(-24, -82, 48, 6);
    ctx.fillStyle = "#f5f0dc";
    ctx.fillRect(-18, -112, 36, 56);
    ctx.fillStyle = P.farmerShirt;
    ctx.fillRect(-18, -112, 36, 10);
    // arms pumping forward, reaching for the turkey
    ctx.strokeStyle = P.farmerShirt;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-18, -108);
    ctx.lineTo(14 + armSwing, -92);
    ctx.moveTo(18, -108);
    ctx.lineTo(40 + armSwing, -96);
    ctx.stroke();
    // hands
    ctx.fillStyle = P.farmerSkin;
    ctx.beginPath();
    ctx.arc(16 + armSwing, -91, 7, 0, Math.PI * 2);
    ctx.arc(42 + armSwing, -95, 7, 0, Math.PI * 2);
    ctx.fill();
    // head
    ctx.fillStyle = P.farmerSkin;
    ctx.beginPath();
    ctx.arc(0, -136, 19, 0, Math.PI * 2);
    ctx.fill();
    // angry brows + mustache
    ctx.strokeStyle = "#3a2410";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, -146);
    ctx.lineTo(-2, -142);
    ctx.moveTo(10, -146);
    ctx.lineTo(2, -142);
    ctx.stroke();
    ctx.fillStyle = "#3a2410";
    ctx.beginPath();
    ctx.ellipse(4, -128, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // eyes
    ctx.fillStyle = "#1a1a1a";
    ctx.beginPath();
    ctx.arc(-6, -140, 2.5, 0, Math.PI * 2);
    ctx.arc(7, -140, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // straw hat
    ctx.fillStyle = P.farmerHat;
    ctx.beginPath();
    ctx.ellipse(0, -152, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-16, -170, 32, 20);
    ctx.fillStyle = "#c0392b";
    ctx.fillRect(-16, -156, 32, 5);
    ctx.restore();
  };

  // Farmer lunging to grab the turkey on the caught screen.
  farmer.drawGrab = function drawFarmerGrab(ctx, turkeyX, turkeyY) {
    farmer.draw(ctx);
    ctx.save();
    ctx.strokeStyle = "#2b1608";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(farmer.x + 42, farmer.y - 95);
    ctx.lineTo(turkeyX - 20, turkeyY - 40);
    ctx.stroke();
    ctx.restore();
  };

  return farmer;
};
