let radius = 100; //how big we want the shaep as a variable
let x = []; //we are going to store the angle points in two empty arrays
let y = [];

function setup() {
  createCanvas(500, 500);

  let angle = radians(360 / 6); //the amount of angles we want being split into angles with 360, at the moment we can leave it hard coded
  for (let i = 0; i < 6; i++) {
    x.push(cos(angle * i) * radius); //pushing the points into the empty arrays using push
    y.push(sin(angle * i) * radius);
  }
  strokeWeight(0.1)
}

function draw() {
  noFill()

  translate(250,250) //hard coded position

  //draw the shape while using a for each loop
  beginShape()

  curveVertex(x[x.length-1], y[y.length-1]) //curved vertexes must have 4 vertexes in order to complete the line and this shape is not exception, two more vertexes have to be added to the end or the shape will not be complete
  for(let i=0; i<x.length; i++){
      curveVertex(x[i], y[i])
  }
  curveVertex(x[0], y[0])
  curveVertex(x[1], y[1])
  
  endShape() //CLOSE is normally used to close or end of shapes however for this it does not work as intended because it is not a curved vertex

  
  // beginShape();
  // curveVertex(1, 1) //first point (not visible, curves the line of the first half)
  // curveVertex(-100, 100) //second point (first point that is visible and starting point of the line)
  // curveVertex(100, 100) //third point (second point of the visible line, actual helps draw rest of line)
  // curveVertex(1, 1) //fourth point (not visible, curves the line of the second half)
  // endShape()
}
