function setup() {
    createCanvas(400, 200);
    background("white");
    noStroke();
    fill("orange");
    rect(0, 0, width / 2, height / 2);
    fill("yellow");
    rect(width / 2, 0, width / 2, height / 2);
    fill("blue");
    rect(0, height / 2, width / 2, height / 2);
    fill("green");
    rect(width / 2, height / 2, width / 2, height / 2);
    fill("black")
    rect(width / 4, height / 4, width / 2, height / 2);

}
let message:string;

function mouseClicked() {


    if (mouseX < width / 2) {
        message = "orange";
    }else if (mouseX>width/2){
    message="yellow";
    }else if(mouseY<height/2){
        message="blue";
    }
    else if (mouseY>height/2){
        message="green";
    }

    fill("white");
    textAlign(CENTER,CENTER);
    text(message,width/2,height/2);






}
