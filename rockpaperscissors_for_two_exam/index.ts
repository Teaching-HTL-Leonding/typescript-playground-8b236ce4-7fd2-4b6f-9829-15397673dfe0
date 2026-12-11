// <<< Add global variables here (if needed). One (probably useful)
//     sample global variable is already included here:
let firstChoice: string = "";

function setup() {
     createCanvas(600, 450);
     let smallerSide=min(height,width);
    background("white");
    noStroke();
    textAlign(CENTER, CENTER);

    fill("yellow");
    rect(0, 0, width / 3, height);
    fill("blue");
    rect(width / 3, 0, width / 3, height);
    fill("red");
    rect(width/3*2,0,width/3,height);

    textSize(smallerSide/3)

    text("")

}

function mouseClicked() {
    // <<< Add mouse click handling code here
}
