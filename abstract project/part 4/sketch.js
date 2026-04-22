let shape;

function setup() {
  createCanvas(windowWidth, windowHeight);

  shape = new Shape(2,10,200, mouseX, mouseY); //declaring a new shape setup allows us to call the shape class in order to draw shape
} //shape can be set here like the radius, amount of angles or how fast it distorts.

function draw() {
  shape.drawShape(mouseX, mouseY); //you must also draw the class in the draw function.
}
