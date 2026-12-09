function setup() {
    createCanvas(400, 200);
    background("black");
    noStroke();
    fill("blue");
    rect(0, 0, width / 2, height / 2);
    fill("orange")
    rect(width / 2, 0, width / 2, height / 2);
    fill("red");
    rect(0, height / 2, width / 2, height / 2);
    fill("yellow")
    rect(width / 2, height / 2, width / 2, height / 2);

}


let message: string;
function mouseClicked() {
  
     if (mouseX < width / 2) {
        message = "red";
    } else if (mouseX > width / 2) {
        message = "orange";
    }
    else if (mouseY < height / 2) {
        message = "orange";
    } else if (mouseY > height / 2) {
        message = "yellow";
    }


      fill("black")
    rect(width * 0.75 / 2, height * 0.75 / 2, width / 4, height / 4)

    fill("white");
    textAlign(CENTER, CENTER);
    text(message, width / 2, height / 2);
}




