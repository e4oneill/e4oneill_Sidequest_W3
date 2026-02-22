// ----------------------------
// game1Screen.js
// ----------------------------

drawMorality();

function drawGame1() {
  background(0);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(28);

  text(
    "You are walking down the street, going home from school when you notice some money lying on the ground with no one around.",
    width / 2 - 10,
    180,
    500,
    200,
  );

  const pickBtn = {
    x: width / 2,
    y: 320,
    w: 300,
    h: 80,
    label: "Pick it up",
  };

  const leaveBtn = {
    x: width / 2,
    y: 430,
    w: 300,
    h: 80,
    label: "Leave it",
  };

  drawButton(pickBtn);
  drawButton(leaveBtn);

  cursor(isHover(pickBtn) || isHover(leaveBtn) ? HAND : ARROW);
}

function game1MousePressed() {
  const pickBtn = { x: width / 2, y: 320, w: 300, h: 80 };
  const leaveBtn = { x: width / 2, y: 430, w: 300, h: 80 };

  if (isHover(pickBtn)) {
    morality -= 1;
    currentScreen = "game2a";
  }

  if (isHover(leaveBtn)) {
    morality += 1;
    currentScreen = "game2b";
  }
}
