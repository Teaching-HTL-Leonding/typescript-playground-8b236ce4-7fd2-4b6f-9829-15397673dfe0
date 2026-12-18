// <<< Declare your variables here
let upperButton = 50;
let upperWater: number = 100;
let middleWater: number = 100 - upperWater;
let bottomWater: number = 100 - middleWater;
function setup() {
    createCanvas(400, 430);
    background("white");
    textAlign(CENTER, CENTER);




}

function mouseClicked() {
    background("white")
    fill("midnightblue");
    textSize(32);
    text("Click to start", width / 2, height / 2);
    strokeWeight(2);
    stroke("blue");
    noFill();
    rect(150, 150, 100, 100);
    rect(20, 20, 100, 100);
    rect(280, 280, 100, 100);
    fill("gray");
    rect(140, 100, 50, 50);
    rect(245, 180, 50, 50);
    fill("blue");
    textSize(50);
    text("V", 140, 80, 50, 100);
    text("V", 270, 210);

    fill("skyblue");
    rect(150, 250, 100, -middleWater);
    rect(20, 70, 100, -upperWater);
    rect(280, 380, 100, -bottomWater);




    if (mouseX > 140 && mouseX < 190) {
        if (mouseY > 80 && mouseY < 130) {
            upperWater -= 10;
            middleWater += 10;
        }
    }
    else if (mouseX < 320 && mouseX > 270 && mouseY < 260 && mouseY > 180) {
        middleWater -= 10;
        bottomWater += 10;
    }

    fill("black");
    text(upperWater, 60, 170);
    text(middleWater, 150, 300);
    text(bottomWater, 250, 380);

}


//rect(150, 150, 100, 100);
//rect(150, 150, 100, 100);
//rect(280, 280, 100, 100);