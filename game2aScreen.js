// ----------------------------
// game2aScreen.js
// ----------------------------

drawMorality();

function drawGame2a() {
  background(0);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(26);

  text(
    "You picked up the money and put it in your pocket.\nWhat do you do next?",
    width / 2,
    200,
  );

  const keepBtn = {
    x: width / 2,
    y: 320,
    w: 300,
    h: 80,
    label: "Keep it",
  };

  const returnBtn = {
    x: width / 2,
    y: 430,
    w: 300,
    h: 80,
    label: "Try to find the owner",
  };

  drawButton(keepBtn);
  drawButton(returnBtn);

  cursor(isHover(keepBtn) || isHover(returnBtn) ? HAND : ARROW);
}

function game2aMousePressed() {
  const keepBtn = { x: width / 2, y: 320, w: 300, h: 80 };
  const returnBtn = { x: width / 2, y: 430, w: 300, h: 80 };

  if (isHover(keepBtn)) {
    morality -= 2;
    currentScreen = "lose";
  }

  if (isHover(returnBtn)) {
    morality += 2;
    currentScreen = "win";
  }
}
