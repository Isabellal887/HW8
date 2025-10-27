//Figuring out clocks


let lastRedrawTime;
let gifPlayed = false; // A flag to track if the GIF has played
let x, y;
let maxDistance;


function preload() {
  myFont = loadFont('BITCOUNT.ttf');
  img = loadImage('desertlanscape.jpg');
  pink1 = loadImage('rose blooming png.gif');
  pink2 = loadImage('pink2.gif');
  pink3 = loadImage('pink3.gif');
  red1 = loadImage('redrose blooming png.gif');
  red2 = loadImage('red2.gif');
  red3 = loadImage('red3.gif');
  moon = loadImage('moonback.png')
    
}

function setup() {
  pink1.pause();
  resetSketch();
  createCanvas(windowWidth, windowHeight);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function resetSketch() {
  loop();
  frameCount = 3600; // Reset p5's built-in frame counter
}

  
function draw() {
  
  
  background (0);
  
  
  if (hour() < 19) { // Display img1 after 2 seconds
      img.resize(600, 600);  
      image(img, 0, 0);
      }
  
  if (hour() > 18) { // Display img1 after 2 seconds
        image(moon, 0, 0);
      }
  
   if (mouseIsPressed === true) {
    fill(255, 0, 0, 255);
  } else {
    fill(140, 184, 255, 0);
  }

  let s = second();
  let m = minute();
  let h = hour();
  let t = 0;
  
  textAlign(CENTER, CENTER);
  textSize(30);
  textFont(myFont);
  
  
  text(`${h}:${m}:${s}`,300, 165); 

  //PINK1 STOP
  
   if (!gifPlayed) {
    pink1.play();
    gifPlayed = true;
  }
  
  // Stop the GIF when it reaches the last frame
  if (pink1.getCurrentFrame() === pink1.numFrames() - 1) {
    pink1.pause();
  }
  
  //PINK2 STOP
  
  if (!gifPlayed) {
    pink2.play();
    gifPlayed = true;
  }
  
  // Stop the GIF when it reaches the last frame
  if (pink2.getCurrentFrame() === pink2.numFrames() - 1) {
    pink2.pause();
  }
  
  //PINK3 STOP
  
  if (!gifPlayed) {
    pink3.play();
    gifPlayed = true;
  }
  
  // Stop the GIF when it reaches the last frame
  if (pink3.getCurrentFrame() === pink3.numFrames() - 1) {
    pink3.pause();
  }
  
  //RED1 STOP
  
  if (!gifPlayed) {
    red1.play();
    gifPlayed = true;
  }
  
  // Stop the GIF when it reaches the last frame
  if (red1.getCurrentFrame() === red1.numFrames() - 1) {
    red1.pause();
  }
  
  //RED2 STOP
  
  if (!gifPlayed) {
    red2.play();
    gifPlayed = true;
  }
  
  // Stop the GIF when it reaches the last frame
  if (red2.getCurrentFrame() === red2.numFrames() - 1) {
    red2.pause();
  }
  
  //RED3 STOP
  
  if (!gifPlayed) {
    red3.play();
    gifPlayed = true;
  }
  
  // Stop the GIF when it reaches the last frame
  if (red3.getCurrentFrame() === red3.numFrames() - 1) {
    red3.pause();
  }
  
  
  //DISPLAY TIME
  
  if (millis() > 0) { // Display img1 after 2 seconds
        image(pink1, -80, 385);
      }
  
  if (millis() > 20000) { // Display img1 after 2 seconds
        image(pink2, 100, 385);
      }
  
  if (millis() > 40000) { // Display img1 after 2 seconds
        image(pink3, 280, 385);
      }
  
  if (millis() > 30000) { // Display img1 after 2 seconds
        image(red3, 330, 470);
      }
  
  if (millis() > 10000) { // Display img1 after 2 seconds
        image(red2, 120, 470);
      }
  
  if (millis() > 50000) { // Display img1 after 2 seconds
        image(red1, 200, 250);
      }
 
  
}





