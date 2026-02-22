// ----------------------------
// loseScreen.js
// ----------------------------

drawMorality();

function drawLose() {
  background(0); // black background
  fill(255, 50, 50); // red text
  textAlign(CENTER, CENTER);
  textSize(36);
  text("Oops! Your choices led to consequences.", width / 2, height / 2 - 50);

  const restartBtn = {
    x: width / 2,
    y: height / 2 + 100,
    w: 220,
    h: 70,
    label: "RESTART",
  };
  drawInstrButton(restartBtn);

  cursor(isHover(restartBtn) ? HAND : ARROW);
}

function loseMousePressed() {
  const restartBtn = { x: width / 2, y: height / 2 + 100, w: 220, h: 70 };
  if (isHover(restartBtn)) {
    currentScreen = "start";
    morality = 0;
  }
}

morality = 0;
