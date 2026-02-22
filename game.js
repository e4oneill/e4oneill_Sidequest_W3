// ----------------------------
// game.js
// ----------------------------

// Global variables
let currentScreen = "start"; // start, instr, game1, game2a, game2b, win, lose
let morality = 0; // hidden morality stat

function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(0);

  // Route to the current screen
  if (currentScreen === "start") drawStart();
  else if (currentScreen === "instr") drawInstr();
  else if (currentScreen === "game1") drawGame1();
  else if (currentScreen === "game2a") drawGame2a();
  else if (currentScreen === "game2b") drawGame2b();
  else if (currentScreen === "win") drawWin();
  else if (currentScreen === "lose") drawLose();
}

// ----------------------------
// Mouse input routing
// ----------------------------
function mousePressed() {
  if (currentScreen === "start") startMousePressed();
  else if (currentScreen === "instr") instrMousePressed();
  else if (currentScreen === "game1") game1MousePressed();
  else if (currentScreen === "game2a") game2aMousePressed();
  else if (currentScreen === "game2b") game2bMousePressed();
  else if (currentScreen === "win") winMousePressed();
  else if (currentScreen === "lose") loseMousePressed();
}

// ----------------------------
// Keyboard input routing
// ----------------------------
function keyPressed() {
  if (currentScreen === "start") startKeyPressed();
  else if (currentScreen === "instr") instrKeyPressed();
}

// ----------------------------
// Hover check
// ----------------------------
function isHover({ x, y, w, h }) {
  return (
    mouseX >= x - w / 2 &&
    mouseX <= x + w / 2 &&
    mouseY >= y - h / 2 &&
    mouseY <= y + h / 2
  );
}

// ----------------------------
// Button drawing (shared)
// ----------------------------
function drawButton({ x, y, w, h, label }) {
  rectMode(CENTER);
  const hover = isHover({ x, y, w, h });
  noStroke();

  if (hover) {
    fill(255);
    drawingContext.shadowBlur = 20;
    drawingContext.shadowColor = color(255, 255, 180);
  } else {
    fill(255);
    drawingContext.shadowBlur = 8;
    drawingContext.shadowColor = color(200, 200, 200);
  }

  rect(x, y, w, h, 14);
  drawingContext.shadowBlur = 0;

  fill(0);
  textSize(26);
  textAlign(CENTER, CENTER);
  text(label, x, y);
}

function drawInstrButton({ x, y, w, h, label }) {
  drawButton({ x, y, w, h, label });
}

function drawMorality() {
  fill(255);
  textSize(18);
  textAlign(RIGHT, TOP);

  text("Morality: " + morality, width - 20, 20);
}
