let angle = 0;          
let baseRotate = 0;     
let Speed = 10;     
let rotateSpeed = 0.8;  

function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);
  colorMode(RGB, 120, 240, 120); 
}



function drawTriangle(xCenter, yStart, gap, rows, cirSize, baseRotate) {
  for (let row = 0; row < rows; row++) {
    let rowCount = row + 1;            
    let radius = (row + 1) * gap;      
    let rowSpeed = map(row, 0, rows - 1, 0.5, 3); 
    
if (radius < 100) {
  fill(200, 100, 100); 
} else {
  fill(0, 100, 100);   
}

    for (let i = 0; i < rowCount; i++) {

      let xy = baseRotate * rowSpeed + i * (360 / rowCount) * 2;


      let x = radius * cos(xy);
      let y = radius * sin(xy);

      let localAngleSpeed = map(radius, gap, rows*gap, 0.9, 2);
      let cirSize = map(sin(frameCount * localAngleSpeed + i*10), -1, 1, 10, 40);

      let hueVal = (xy + angle * 2) % 360;
      fill(hueVal, 100, 100);


      circle(x, y, cirSize);
    }
  }
}

function draw() {
  background(0);

  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(color(1, 91, 200), color(0, 150, 255), inter);
    stroke(c);
    line(0, y, width, y);
  }


  let cirSize = map(sin(angle)*2, 2, 1, 20, 500);

  translate(width / 2, height / 2)
  ;

  drawTriangle(0, -80, 60, 5, cirSize*2, baseRotate);

  angle += Speed;
  baseRotate += rotateSpeed;
}