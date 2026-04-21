let myCars = []; 


function setup() {
  createCanvas(400, 400);  
}

function draw() {
  background(220);
  for (let j = 0; j <myCars.length; j ++){
  myCars[j].drive();
  myCars[j].display();
  myCars[j].flip();
  }
}

function mousePressed(){
  let i = new Car(color(random(255),random(255),random(255)), mouseX,mouseY,1,1, random(360), random(50));
  
  myCars.push(i);
  
}