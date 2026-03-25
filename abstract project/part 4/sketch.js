let stepSize = 2;
let numOfPoints = 10;
let radius = 200;
let x = [];
let y = [];

let posX;
let posY;

function setup() {
  createCanvas(windowWidth, windowHeight);

  posX = width/2;
  posY = height/2;

  let angle = radians(360 / numOfPoints);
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

  for(let i = 0; i < numOfPoints; i++){
    x[i] += random(-stepSize, stepSize);
    y[i] += random(-stepSize, stepSize);
  }
}
