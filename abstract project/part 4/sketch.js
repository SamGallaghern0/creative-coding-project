let shape;

function setup() {
  createCanvas(windowWidth, windowHeight);

  shape = new Shape(2,10,200, mouseX, mouseY);
}

function draw() {
  shape.drawShape();
}
