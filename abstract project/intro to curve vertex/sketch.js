function setup() {
  createCanvas(400, 400);
}

function draw() {
  noFill()

  translate(200,200)
  beginShape();

  curveVertex(1, 1) //first point (not visible, curves the line of the first half)
  curveVertex(-100, 100) //second point (first point that is visible and starting point of the line)
  curveVertex(100, 100) //third point (second point of the visible line, actual helps draw rest of line)
  curveVertex(1, 1) //fourth point (not visible, curves the line of the second half)

  endShape()
}
