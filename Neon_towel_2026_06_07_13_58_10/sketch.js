function setup() {
  createCanvas(600, 400); 
}

function draw() {
  background("#000066");
  
//태양이 지는 일몰 대신 만약에 달이 바다에서 지게 된다면, 즉 월몰이 더 극적으로 일어나게 된다면, 어떻게 될까 상상해봤습니다.
  
  fill(255);
  triangle(30, 10, 60, 20, 80, 40);
  
  fill(255);
  triangle(80, 40, 100, 20, 130, 10 )
  
  fill(255);
  triangle(30, 10, 20, 15, 5, 40)
  
  fill(255);
  triangle(130, 10, 140, 15, 155, 40 )
  
  fill(255);
  triangle(70, 50, 100, 60, 120, 80);
  
  fill(255);
  triangle(120, 80, 140, 60, 170, 50)
  
  fill(255);
  triangle(70, 50, 60, 55, 45, 80)
  
  fill(255);
  triangle(170, 50, 180, 55, 195, 80 )

  fill("#FFFF99")
  circle(300, 200, 250)
  
stroke("#FFFF33");
  strokeWeight(30);
  fill("#FFFF00");
 circle(300, 200, 150);
  
  stroke("#CCCC00");
  strokeWeight(5);
  fill("#4040FF");
  quad(700, 220, -10, 220, 0, 400, 600, 400);
  
    stroke(0)
  fill("#606060")
  quad(400, 210, 550, 210, 500, 250, 450, 250)
  
  stroke(0)
  fill(0)
  quad(470, 130, 480, 130, 480, 210, 470, 210)
  
  stroke(0)
  fill("	#606060")
  triangle(480,130, 550, 150, 480, 170)
  
  noStroke();
  fill("#40A0FF");
  quad(600, 250, 0, 240, 0, 400, 600, 400);
  
  stroke("#999900");
  fill("#CCCC66");
  quad(700, 300, -10, 290, 0, 400, 600, 400);

  noStroke();
  fill("#FFFF66	");
  quad(  600, 370, 0, 310,  0, 400, 600, 400);

  noStroke();
  fill("#FFFFC0	");
  quad( 600, 330, 0, 390, 0, 400, 600, 400);
}