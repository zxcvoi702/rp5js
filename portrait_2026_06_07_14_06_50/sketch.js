
let bgColor = 220;  
function setup() {
  createCanvas(400, 600);
  background(bgColor);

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
  

  noStroke();  
    fill(255);
   ellipse(160, 300, 60, 20);
  noStroke();
   fill(255);
   ellipse(240, 300, 60, 20);
  fill(0);
  ellipse(160, 300, 15, 15);//타원1
  fill(0);
  ellipse(240, 300, 15, 15);//타원2
  

    line(140, 300, 170, 300);  
    line(230, 300, 260, 300);// 직선
          fill(0);
  ellipse(320, 650, 140, 400);//오른쪽팔
   fill(0);
  ellipse(80, 650, 140, 400);//왼쪽 팔
  }



