// Turkey Run — keyboard and mouse input, edge-triggered presses.
var TR = window.TR || (window.TR = {});

TR.createInput = function createInput(canvas) {
  var input = {
    jumpPressed: false,
    duckHeld: false,
    restartPressed: false,
    startPressed: false,
    mutePressed: false,
    clickX: 0,
    clickY: 0,
    clicked: false
  };

  function markJump() { input.jumpPressed = true; input.startPressed = true; }
  function markRestart() { input.restartPressed = true; input.startPressed = true; }

  window.addEventListener("keydown", function onKeyDown(event) {
    if (event.repeat) return;
    var key = event.key;
    if (key === " " || key === "ArrowUp" || key === "w" || key === "W") {
      markJump();
      event.preventDefault();
    } else if (key === "ArrowDown" || key === "s" || key === "S") {
      input.duckHeld = true;
      event.preventDefault();
    } else if (key === "Enter") {
      markRestart();
    } else if (key === "r" || key === "R") {
      markRestart();
    } else if (key === "m" || key === "M") {
      input.mutePressed = true;
    }
  });

  window.addEventListener("keyup", function onKeyUp(event) {
    var key = event.key;
    if (key === "ArrowDown" || key === "s" || key === "S") input.duckHeld = false;
  });

  canvas.addEventListener("mousedown", function onMouseDown(event) {
    var rect = canvas.getBoundingClientRect();
    input.clickX = (event.clientX - rect.left) * (canvas.width / rect.width);
    input.clickY = (event.clientY - rect.top) * (canvas.height / rect.height);
    input.clicked = true;
    markJump();
  });

  input.consumeJump = function consumeJump() {
    var pressed = input.jumpPressed;
    input.jumpPressed = false;
    return pressed;
  };
  input.consumeRestart = function consumeRestart() {
    var pressed = input.restartPressed;
    input.restartPressed = false;
    return pressed;
  };
  input.consumeStart = function consumeStart() {
    var pressed = input.startPressed || input.clicked;
    input.startPressed = false;
    input.clicked = false;
    return pressed;
  };
  input.consumeMute = function consumeMute() {
    var pressed = input.mutePressed;
    input.mutePressed = false;
    return pressed;
  };
  input.clearClick = function clearClick() { input.clicked = false; };

  return input;
};
