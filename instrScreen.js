// ----------------------------
// instrScreen.js
// ----------------------------

drawMorality();

function drawInstr() {
  background(0); // black
  fill(255); // white text
  textAlign(CENTER, TOP);
  textSize(36);
  text("Instructions", width / 2, 80);

  textSize(18);
  text("Follow the story and make the right choices.", width / 2, 160);

  const backBtn = { x: width / 2, y: 560, w: 220, h: 70, label: "BACK" };
  drawInstrButton(backBtn);

  cursor(isHover(backBtn) ? HAND : ARROW);
}

function instrMousePressed() {
  const backBtn = { x: width / 2, y: 560, w: 220, h: 70 };
  if (isHover(backBtn)) currentScreen = "start";
}

function instrKeyPressed() {
  if (keyCode === ESCAPE || key === "b" || key === "B") currentScreen = "start";
}
