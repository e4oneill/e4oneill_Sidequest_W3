// ----------------------------
// startScreen.js
// ----------------------------
function drawStart() {
  background(0); // black background
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(46);
  text("What Will You Do?", width / 2, 180);

  const startBtn = { x: width / 2, y: 320, w: 240, h: 80, label: "START" };
  const instrBtn = {
    x: width / 2,
    y: 430,
    w: 240,
    h: 80,
    label: "INSTRUCTIONS",
  };

  drawButton(startBtn);
  drawButton(instrBtn);

  cursor(isHover(startBtn) || isHover(instrBtn) ? HAND : ARROW);
}

function startMousePressed() {
  const startBtn = { x: width / 2, y: 320, w: 240, h: 80 };
  const instrBtn = { x: width / 2, y: 430, w: 240, h: 80 };

  if (isHover(startBtn)) currentScreen = "game1";
  else if (isHover(instrBtn)) currentScreen = "instr";
}

function startKeyPressed() {
  if (keyCode === ENTER) currentScreen = "game1";
  if (key === "i" || key === "I") currentScreen = "instr";
}
