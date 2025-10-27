let isPaused = false;

function setup() {
  createCanvas(400, 400);
  textFont('Times New Roman');
  
}


function draw() {
  
  
 let r = random(1, 40);

    let RED = map(mouseY, 0, width, 0, 204);  
    let GREEN = map(mouseY, 0, width, 0, 150); 
    let BLUE = map(mouseY, 0, width, 0, 255);
  
    let RED1 = map(mouseY, 0, width, 0, 204);  
    let GREEN1 = map(mouseY, 0, width, 0, 150); 
    let BLUE1 = map(mouseY, 0, width, 0, 255); 
    
  
  
  background(RED, GREEN, BLUE);
  fill(0);
  rect(20,20, 360, 360, 20);
  fill(255);
  rect(150, 360, 100, 12, 20)

  
 
  
  //Chat Bubble 1
  
  {let CB1 = noStroke();
  fill(RED, GREEN, BLUE);
  rect(50,40, 200, 120, 15);
  noStroke();
  beginShape();
  curveVertex(10, 175)
  curveVertex(10, 175)
  curveVertex(100, 150)
  curveVertex(60, 145)
  curveVertex(40, 165)
  curveVertex(10, 175)
  curveVertex(10, 175)
  endShape();}
  
  
 
  //Chat Bubble 2 
  
  let CB2 = fill(RED1, GREEN1, BLUE1);
  rect(150, 200, 200, 120, 15);
  push();
  translate(width, 163);
  scale(-1,1);
  noStroke();
  beginShape();
  curveVertex(10, 175)
  curveVertex(10, 175)
  curveVertex(100, 150)
  curveVertex(60, 145)
  curveVertex(40, 165)
  curveVertex(10, 175)
  curveVertex(10, 175)
  endShape();
  pop();
  
  
  //PHRASES
  

  
  fill(0);
   let phrases = ['hello', 'hi', 'Whats up?',  'What are your plans for today?', 'Dude you will never believe what happened ', 'Heyyyyy', 'whats the password?', 'Whats for dinner', 'want a brownie?', 'Football today!',  'Who are you?', 'Perchance.', 'lol', 'Good morning!', 'Cant wait for Halloween', 'Pumpkin spice lattes are back!!', 'Whats your fav season?', 'Heading to class now', 'Whats the date?', 'Where are you rn', 'I am once again alive', 'Bro i heard you got struck by lightning?!', 'What book are you reading rn?'];
   

  // Choose a random element from the array.
  let choice = random(phrases);
  let choice2 = random(phrases);

  // Style the text.
  textAlign(LEFT, TOP);
  textSize(18);

 
   text(choice, 110, 55, 100, 150);
  text(choice2, 200, 220,100, 150); 
}
  
  function mousePressed() {
  if (isPaused) {
    loop(); // Resume the draw loop
    isPaused = false;
  } else {
    noLoop(); // Pause the draw loop
    isPaused = true;
  }
}