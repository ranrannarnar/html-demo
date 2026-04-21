let video1;
let playing=true;
let song1;
let isPlaying=false;


function preload(){
  song1 = loadSound('01.aif');
}
function setup() {
  createCanvas(400, 400);
  video1= createVideo('p6.mp4');
  video1.hide();
  video1.loop();
  video1.size(400,400);
  
  song1.setVolume(0.5);
}

function draw() {
  
  background(220);
  //let img = video1.get();
    //image(img,0, 0);
  image(video1,0, 0); 
}

function mousePressed(){
  if(playing){
    video1.pause();
  }else{
    video1.play();
  }
  playing=!playing;
  
  if (isPlaying()) {
    song1.stop();    
  } else {
    song1.play(); 
    isPlaying = ! isPlaying;  
  }
}