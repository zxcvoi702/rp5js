/*************************
1. keyboard :
          - 초기 상태(스페이스바)나, d 키를 누르면 낮(day)상태로 변하고, n 키를 누르면 밤(night)상태로 변한다.
          -또한 낮 상태에서는 눈이 떠지고 양팔을 들고 있는 반면에, 밤 상태에서는 눈을 감고 양팔이 내려가 있다.
          
2. mouse :
        -눈을 뜨고 있는 낮 상태에서 마우스 포인터를 움직이면 눈동자가 눈의 범위 내에서 마우스의 움직임을 따라온다. 
********************/

let bgColor = 220;  
function setup() {
  createCanvas(400, 600);
  background(bgColor);
}

let nPressed = false;  // false = 타원, true = 직선 (기본값 false → 타원으로 시작)

function draw() {
  
  let ex1 = constrain(mouseX, 130, 190); // 타원1 x범위
let ex2 = constrain(mouseX, 210, 270); // 타원2 x범위
  
  noStroke();
  fill(0);
  quad(80, 450, 80, 700, 320, 700, 320, 450)
  fill("#FFE5E5")
   triangle(150, 450, 250, 450, 200, 500);

  
    push();
 translate(170, 400);
  rotate(radians(50));
  fill("#FFB2B2");
  ellipse(-100,0, 50, 30);
  pop();
  
      push();
  translate(230, 400);
  rotate(radians(-50));
  fill("#FFB2B2");
          ellipse(100,0, 50, 30);
  pop();
  
  fill("#FFE5E5");
  quad(170, 390, 170, 450, 230, 450, 230, 390)
  stroke(0)
  strokeWeight(1)
  fill("#FFE5E5");
  ellipse(200, 300, 200);
  noStroke();

  stroke("#CC0066")
  strokeWeight(2)
  noFill()
  arc(200, 330, 80, 80, radians(30), radians(150));
  
  noStroke();
  fill("#FFB2B2");
  ellipse(200, 330, 20, 30);
  
  push();
  translate(250, 230);
  rotate(radians(30));
  fill(0);
  ellipse(0, 0, 150, 80);
  pop();
  
  push();
  translate(150, 230);
  rotate(radians(-30));
  fill(0);
  ellipse(0, 0, 150, 80);
  pop();
  

  stroke(0)
  strokeWeight(3);
  noFill();
  arc(160, 305, 80, 60, radians(210), radians(320));
  
    stroke(0)
  strokeWeight(3);
  noFill();
  arc(240, 305, 80, 60, radians(210), radians(320));
  
    // 타원 ↔ 직선
  if (!nPressed) {
  noStroke();  
    fill(255);
   ellipse(160, 300, 60, 20);
  noStroke();
   fill(255);
   ellipse(240, 300, 60, 20);
  fill(0);
  ellipse(ex1, 300, 15);//타원1
  fill(0);
  ellipse(ex2, 300, 15);//타원2
  
    push();
translate(320, 550);   
rotate(radians(30));   
fill(0);
ellipse(0, 0, 140, 400); 
pop();//오른쪽팔
    
push();
translate(80, 550);  
rotate(radians(-30)); 
fill(0);
ellipse(0, 0, 140, 400); 
pop();//왼쪽팔
  } else {
    line(140, 300, 170, 300);  
    line(230, 300, 260, 300);// 직선
          fill(0);
  ellipse(320, 650, 140, 400);//오른쪽팔
   fill(0);
  ellipse(80, 650, 140, 400);//왼쪽 팔
  }
}



function keyPressed() {
  if (key === 'N' || key === 'n') {
    bgColor = color("#404040"); 
  } else if (key === 'D' || key === 'd'){
    bgColor = color("#80C0FF"); 
  } else if (key === ' ') {
    bgColor = 220; 
  }
  
    if (key === 'n') {
    nPressed = true; 
  }
  if (key === 'd' || key === ' ') {
    nPressed = false;  
  }
  
    if (key === 's') {
    saveGif('mySketch', 12);
    }
  
  background(bgColor);
}