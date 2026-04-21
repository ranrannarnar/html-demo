class Car {

  // The Constructor is defined with arguments.
  constructor( tempC, tempXpos, tempYpos, tempXspeed, tempYspeed, tempDegree, tempDegreechange) {
    this.c = tempC;
    this.xpos = tempXpos;
    this.ypos = tempYpos;
    this.xspeed = tempXspeed;
    this.yspeed = tempYspeed;
    this.xdegree = tempDegree;
    this.degreechange = tempDegreechange;
    

  }

  display() {
     push();
     stroke(0);
     fill(this.c);
   
    translate(this.xpos,this.ypos);
    rotate(radians(this.xdegree));
    rectMode(CENTER);
    rect(0,0,20,10);
     pop();
  }

  drive() {
    this.xpos = this.xpos + this.xspeed;
    if (this.xpos > width) {
      this.xpos = 0;
    }
    this.ypos = this.ypos + this.yspeed;
    if (this.ypos > height) {
      this.ypos = 0;
    }
  }
  
  flip(){
    this.xdegree += this.degreechange;
  }
  
}