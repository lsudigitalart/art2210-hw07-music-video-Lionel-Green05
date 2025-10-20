let mySong
let isPlaying = false

//shapes

let ellipse1 = 50 
let ellipse2 = 100
let ellipse3 = 150 



let sunWidth = 1.9
let sunHeight = 1.2
let sunHLimit = 3.5
//colors

let bgColorR = 39
let bgColorG = 39
let bgColorB = 87

let waterColorR = 0
let waterColorG = 0
let waterColorB = 128

let cloudColor = 125

let hillColorR = 136
let hillColorG = 45
let hillColorB = 23



function preload() {
  mySong = loadSound('assets/OnMelancholyHill.mp3');
  
}

function setup() {

  
  createCanvas(750, 500);
  
  setupText = 'Click to Play the Song'
  timesPlayed = 0;

  fft = new p5.FFT();
  fft.setInput(mySong);  // Connect FFT to the song
  
  
}

function draw() {
   
  

  //background
  
  if (bgColorR < 253 && isPlaying == true) {
    bgColorR += 0.1
  } else {
    
  }

  if (bgColorG < 94 && isPlaying == true) {
    bgColorG += 0.1
  } else {
    
  }

  if (bgColorB < 83 && isPlaying == true) {
    bgColorB += 0.1
  } else {
    
  }


  background(bgColorR,bgColorG,bgColorB); // dark blue background

    

  // Analyze the audio
 
  let spectrum = fft.analyze();
  let bass = fft.getEnergy("bass");     // 20–140 Hz
  let mid = fft.getEnergy("mid");       // 140–4000 Hz
  let treble = fft.getEnergy("treble"); // 4000–20000 Hz


  // sun
  noStroke();

  fill(255,206,27);
  circle(width/sunWidth, height/sunHeight, map(bass, 0, 255, 10, 150));
 

  // sun rays
  stroke(255,206,27, map(treble, 0, 255, 50, 200));
  strokeWeight(2);
    for (let angle = 0; angle < 360; angle += 20) {
    let x1 = width/sunWidth + cos(radians(angle)) * 50;
    let y1 = height/sunHeight + sin(radians(angle)) * 50;
    let x2 = width/sunWidth + cos(radians(angle)) * map(treble, 0, 255, 60, 150);
    let y2 = height/sunHeight + sin(radians(angle)) * map(treble, 0, 255, 60, 150);
    line(x1, y1, x2, y2);
  }

  if (sunHeight <= sunHLimit && isPlaying == true) {
    sunHeight += 0.0008
  } else {

  }
  

    // Moving clouds

  

 if (ellipse1 < width + 200) {
    ellipse1 = frameCount % (width + 300) - 200;
  } else {
    ellipse1 = random(-200, -100);
  }

    if (ellipse2 < width + 200) {
    ellipse2 = frameCount % (width + 200) - 200;
    } else {
    ellipse2 = random(-200, -100);
    }
    
    if (ellipse3 < width + 300) {
    ellipse3 = frameCount % (width + 100) - 200;
    }
    else {
    ellipse3 = random(-200, -100);
    }

  //cloudShapes

    

    fill(cloudColor);
    noStroke();
    ellipse(ellipse1 + 50, 100, 80, 80);
    ellipse(ellipse1 + 90, 100, 80, 80);
    ellipse(ellipse1 + 70, 80, 80, 80);
    ellipse(ellipse1 + 120, 100, 80, 80);
    ellipse(ellipse1 + 110, 80, 80, 80);  
    ellipse(ellipse1 + 150, 100, 80, 80);

    fill(cloudColor);
    noStroke();
    ellipse(ellipse2 + 200, 150, 80, 80);
    ellipse(ellipse2 + 240, 150, 80, 80);
    ellipse(ellipse2 + 220, 130, 80, 80);
    ellipse(ellipse2 + 260, 150, 80, 80);
    ellipse(ellipse2 + 250, 130, 80, 80);  
    ellipse(ellipse2 + 290, 150, 80, 80);

    fill(cloudColor);
    noStroke();
    ellipse(ellipse3 + 400, 80, 80, 80);
    ellipse(ellipse3 + 440, 80, 80, 80);
    ellipse(ellipse3 + 420, 60, 80, 80);
    ellipse(ellipse3 + 460, 80, 80, 80);
    ellipse(ellipse3 + 450, 60, 80, 80);  
    ellipse(ellipse3 + 490, 80, 80, 80);

    fill(cloudColor);
    noStroke();
    ellipse(ellipse1 + 320, 100, 80, 80);
    ellipse(ellipse1 + 360, 100, 80, 80);
    ellipse(ellipse1 + 340, 80, 80, 80);
    ellipse(ellipse1 + 380, 100, 80, 80);
    ellipse(ellipse1 + 370, 80, 80, 80);  
    ellipse(ellipse1 + 410, 100, 80, 80);

    if (cloudColor < 255 && isPlaying == true) {
    cloudColor += 0.1
  } else {
    
  }

    //water
    fill(waterColorR,waterColorG,waterColorB);
    noStroke();
    rect(0, 400, width, 200);
    
    if (waterColorR < 127 && isPlaying == true) {
    waterColorR += 0.03
  } else {
    
  }
    
    if (waterColorG < 0 && isPlaying == true) {
    waterColorG += 0.03
  } else {
    
  }

  if (waterColorB < 255 && isPlaying == true) {
    waterColorR += 0.03
  } else {
    
  }

  //spectrum
  noStroke();
  let numBars = 72;
  for (let i = 0; i < numBars; i++) {
    let specIndex = int(map(i, 0, numBars, 0, spectrum.length));
    let barHeight = map(spectrum[specIndex], 0, 255, 0, height/2);
    
    fill(waterColorR,waterColorG,waterColorB);
    rect(i * (width/numBars+10), height - barHeight, width/numBars - 2, barHeight);
  }

    //hill
    fill (hillColorR,hillColorG,hillColorB);
    noStroke();
    arc(395, 600, 400, 500, PI, TWO_PI);

    if (hillColorR < 190 && isPlaying == true) {
    hillColorR += 0.02
  } else {
    
  }

  if (hillColorG < 81 && isPlaying == true) {
    hillColorG += 0.02
  } else {
    
  }

  if (hillColorB < 3 && isPlaying == true) {
    hillColorB += 0.02
  } else {
    
  }

    // tree
    fill('sienna');
    rect(385, 300, 20, 100);
    fill('green');
    triangle(355, 300, 395, 200, 435, 300,);
    triangle(360, 250, 395, 150, 430, 250);

  



 // Instructions text
 
  fill(255);
  textSize(24);
  textAlign(CENTER, CENTER);
  text(setupText, width / 2, height / 2);

    

}

function mousePressed() {

    if (timesPlayed > 0) {
    mySong.pause();
    setupText = 'Click to Play the Song'
    timesPlayed = 0;
    isPlaying = false
  } else {
    mySong.play();
  setupText = '';
  timesPlayed += 1;
  isPlaying = true
  }
}


