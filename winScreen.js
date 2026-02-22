// ----------------------------
// winScreen.js
// ----------------------------

drawMorality();

function drawWin() {
  background(255); // white background
  fill(0); // black text
  textAlign(CENTER, CENTER);
  textSize(36);
  text("You made the right choices! Feel proud.", width / 2, height / 2 - 50);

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

function winMousePressed() {
  const restartBtn = { x: width / 2, y: height / 2 + 100, w: 220, h: 70 };
  if (isHover(restartBtn)) {
    currentScreen = "start";
    morality = 0;
  }
}

morality = 0;
