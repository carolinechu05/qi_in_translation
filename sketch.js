let img;
let song;
let amp;
let angle = 0;

function preload() {
  img = loadImage('draft.png');
  song = loadSound('thesis2.wav');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  imageMode(CENTER);
  amp = new p5.Amplitude();
  song.loop();
  song.pause();
}

function draw() {
  // --- PROJECTION BACKGROUND ---
  drawVignette(); 

  if (song && song.isLoaded()) {
    let level = amp.getLevel();
    
    // INCREASED SPEED: 0.5 is minimum, 15.0 is a fast swirl
    let speed = map(level, 0, 0.5, 0.5, 15.0);
    angle += speed;

    translate(width / 2, height / 2);
    let pulse = map(level, 0, 0.5, 1, 1.15);
    scale(pulse);

    // --- STEP 1: THE DISTANT SHADOW ---
    push();
    rotate(angle);
    tint(0, 100); 
    image(img, 40, 40, height * 0.95, height * 0.95); 
    pop();

    // --- STEP 2: THE "LIGHT BEAM" GLOW ---
    // This draws a slightly blurred, bright version behind the main lines
    push();
    rotate(angle);
    tint(100, 200, 255, 50); // Faint blue glow
    image(img, 0, 0, height * 0.82, height * 0.82);
    pop();

    // --- STEP 3: THE MAIN PROJECTION ---
    push();
    rotate(angle);
    // Bright white-blue tint to mimic a projector bulb
    tint(200, 230, 255); 
    
    // Thickness Jitter
    let thickness = 1; 
    image(img, -thickness, 0, height * 0.8, height * 0.8);
    image(img, thickness, 0, height * 0.8, height * 0.8);
    image(img, 0, -thickness, height * 0.8, height * 0.8);
    image(img, 0, thickness, height * 0.8, height * 0.8);
    
    image(img, 0, 0, height * 0.8, height * 0.8);
    pop();

  } else {
    fill(255);
    textAlign(CENTER);
    text("PREPARING PROJECTION...", width/2, height/2);
  }
}

// Function to create a "Spotlight" effect on the wall
function drawVignette() {
  background(50); // Deep background
  noFill();
  for (let r = height; r > 0; r -= 4) {
    let alpha = map(r, 0, height, 40, 0);
    stroke(255, 255, 255, alpha); // Soft blue light spill
    strokeWeight(4);
    ellipse(width / 2, height / 2, r * 1.5, r * 1.5);
  }
}

function mousePressed() {
  if (song.isPlaying()) {
    song.pause();
  } else {
    song.play();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}