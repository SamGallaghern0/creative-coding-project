let radius = 100; //how big we want the shaep as a variable
let x = []; //we are going to store the angle points in two empty arrays
let y = [];

function setup() {
  createCanvas(1000, 1000);

  let angle = radians(360 / 5); //the amount of angles we want being split into angles with 360, at the moment we can leave it hard coded
  for (let i = 0; i < 5; i++) {
    x.push(cos(angle * i) * radius); //pushing the points into the empty arrays using push
    y.push(sin(angle * i) * radius);
  }
}

function draw() {
  noFill()

  translate(500,500)

  beginShape()
  endShape()

  
  // beginShape();
  // curveVertex(1, 1) //first point (not visible, curves the line of the first half)
  // curveVertex(-100, 100) //second point (first point that is visible and starting point of the line)
  // curveVertex(100, 100) //third point (second point of the visible line, actual helps draw rest of line)
  // curveVertex(1, 1) //fourth point (not visible, curves the line of the second half)
  // endShape()
}
