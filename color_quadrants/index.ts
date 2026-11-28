function setup() {
    createCanvas(400, 200);
    let textAreaWidth: number = width / 2;
    let textAreaHeight: number = height / 4;
    background("black");
    noStroke();
    fill("yellow");
    rect(0, 0, width / 2, height / 2);
    fill("green")
    rect(width / 2, 0, width / 2, height / 2);
    fill("blue")
    rect(0, height * 0.5, width * 0.5, height / 2);
    fill("red");
    rect(width / 2, height / 2, width/2 , height/2);
    fill("black");
    rect(width / 4, height / 2.5, textAreaWidth, textAreaHeight);
    fill("white");
    if (mouseX < width / 4) {
        message = "yellow";
    }
    else if (mouseX > width / 4) {
        message = "green";
    }
    else if (mouseY < height / 2) {
        message = "blue";
    }
    else if (mouseY > height / 2) {
        message = "red";
    }

    fill("white")
    text(message, width*0.5, height / 2);









}




let message: string