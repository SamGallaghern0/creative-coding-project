class Shape {
    constructor(_stepSize, _numOfPoints, _radius, _mX, _mY){
        this.stepSize = _stepSize;
        this.numOfPoints = _numOfPoints;
        this.radius = _radius;
        this.x = [];
        this.y = [];
        this.posX;
        this.posY;
        this.mX = _mX;
        this.mY = _mY;
    }

    drawShape(){
        this.getAngle();
        this.makeShape();
    }

    getAngle(){
        this.posX = width/2;
        this.posY = height/2;

        let angle = radians(360 / this.numOfPoints);
        for (let i = 0; i < this.numOfPoints; i++) {
            this.x.push(cos(angle * i) * this.radius);
            this.y.push(sin(angle * i) * this.radius);
        }
        strokeWeight(0.1)
    }

    makeShape(){
        noFill()
        this.posX += (this.mX - this.posX) * 0.01;
        this.posY += (this.mY - this.posY) * 0.01; //mouseX and mouseY do not work by default in custom classes and only do so in draw because draw has a loop on by default

        translate(this.posX, this.posY);

        beginShape()

        curveVertex(this.x[this.x.length-1], this.y[this.y.length-1])
        for(let i=0; i<this.x.length; i++){
            curveVertex(this.x[i], this.y[i])
        }
        curveVertex(this.x[0], this.y[0])
        curveVertex(this.x[1], this.y[1])
  
        endShape()

        for(let i = 0; i < this.numOfPoints; i++){
            this.x[i] += random(-this.stepSize, this.stepSize);
            this.y[i] += random(-this.stepSize, this.stepSize);
        }
    }
}