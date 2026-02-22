// ----------------------------
// game2bScreen.js
// ----------------------------

drawMorality();

function drawGame2b() {
  background(0);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(26);

  text(
    "You left the money on the ground and as your walking\n you begin to think to yourself...\nWhat do you do next?",
    width / 2,
    200,
  );

  const goBackBtn = {
    x: width / 2,
    y: 320,
    w: 300,
    h: 80,
    label: "Go back for it",
  };

  const walkBtn = {
    x: width / 2,
    y: 430,
    w: 300,
    h: 80,
    label: "Walk away",
  };

  drawButton(goBackBtn);
  drawButton(walkBtn);

  cursor(isHover(goBackBtn) || isHover(walkBtn) ? HAND : ARROW);
}

function game2bMousePressed() {
  const goBackBtn = { x: width / 2, y: 320, w: 300, h: 80 };
  const walkBtn = { x: width / 2, y: 430, w: 300, h: 80 };

  if (isHover(goBackBtn)) {
    morality -= 1;
    currentScreen = "lose";
  }

  if (isHover(walkBtn)) {
    morality += 1;
    currentScreen = "win";
  }
}
