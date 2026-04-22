class Shape {
    constructor(_stepSize, _numOfPoints, _radius, _mX, _mY){ //some variables can be defined when creating a new class in the sketch such as the number of points
        this.stepSize = _stepSize;
        this.numOfPoints = _numOfPoints;
        this.radius = _radius;
        this.x = [];
        this.y = [];
        this.posX = width/2;
        this.posY = height/2;
        this.mX = _mX;  //put all variables in this constructor using this. 
        this.mY = _mY;  //this. is similar to let but it is used in a class.

        let angle = radians(360 / this.numOfPoints); //angle must be defined here so that a ghost circle is not drawn repeatedly
        for (let i = 0; i < this.numOfPoints; i++) { //must be in constructor so it can be run once
            this.x.push(cos(angle * i) * this.radius); //if it was in the getAngle it would redraw the circle constantly as it would reset back to the base shape
            this.y.push(sin(angle * i) * this.radius);
        }
    }

    drawShape(_mX, _mY){ //this function is being used so that the class only has to call this one in the draw function
        this.mX = mouseX; //define mouseX and mouseY here because drawShape is drawn in the draw function
        this.mY = mouseY;
        this.getAngle();
        this.makeShape();
    }

    getAngle(){ //create function called getAngle because there is no setup function in the class.
        strokeWeight(0.1)
    }

    makeShape(){ //put the code from draw into this function because there is no draw function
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