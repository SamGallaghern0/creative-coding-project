let radius = 100;
let x = [];
let y = [];

let posX; //define posX and posY up here otherwise the mouse will not be at the center of the circle
let posY;

function setup() {
  createCanvas(500, 500);

  posX = 250; //must add the starting position of the shape
  posY = 250;

  let angle = radians(360 / 6);
  for (let i = 0; i < 6; i++) {
    x.push(cos(angle * i) * radius);
    y.push(sin(angle * i) * radius);
  }
  strokeWeight(0.1)
}

function draw() {
  noFill()
  // here is how to make the shape follow the users mouse
  posX += (mouseX - posX) * 0.01; //so to make the shape not start in the corner add a short delay
  posY += (mouseY - posY) * 0.01;

  translate(posX, posY) //this translates the shape to the position of the mouse, the original had the posZ and Y equivilent somewhere else but putting it here does the same thing.
  //translate(250,250) //hard coded position

  beginShape()

  curveVertex(x[x.length-1], y[y.length-1])
  for(let i=0; i<x.length; i++){
      curveVertex(x[i], y[i])
  }
  curveVertex(x[0], y[0])
  curveVertex(x[1], y[1])
  
  endShape()

  //adding randomization to the shape to have it distort
  for(let i = 0; i < 6; i++){
    x[i] += random(-2, 2); //randomize all the points in the x and y array to have them either move -2 to 2
    y[i] += random(-2, 2); //we are not using push as we are not adding new points, we are changing the points in the array.
  }
}
