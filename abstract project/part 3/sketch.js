let stepSize = 2; //add the space the shape moves as a variable
let numOfPoints = 10; //variable which contains the number of points the shape has
let radius = 200;
let x = [];
let y = [];

let posX; //define posX and posY up here otherwise the mouse will not be at the center of the circle
let posY;

function setup() {
  //createCanvas(500, 500);
  createCanvas(windowWidth, windowHeight);

  posX = width/2; //this make it so that the shape starts at the middle of the canvas all the time.
  posY = height/2;

  let angle = radians(360 / numOfPoints); //added variable
  for (let i = 0; i < numOfPoints; i++) {
    x.push(cos(angle * i) * radius);
    y.push(sin(angle * i) * radius);
  }
  strokeWeight(0.1)
}

function draw() {
  noFill()
  posX += (mouseX - posX) * 0.01;
  posY += (mouseY - posY) * 0.01;

  translate(posX, posY)

  beginShape()

  curveVertex(x[x.length-1], y[y.length-1])
  for(let i=0; i<x.length; i++){
      curveVertex(x[i], y[i])
  }
  curveVertex(x[0], y[0])
  curveVertex(x[1], y[1])
  
  endShape()

  for(let i = 0; i < numOfPoints; i++){ //added variable
    x[i] += random(-stepSize, stepSize); //added variable
    y[i] += random(-stepSize, stepSize);
  }
}
