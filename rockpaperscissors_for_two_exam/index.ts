// <<< Add global variables here (if needed). One (probably useful)
//     sample global variable is already included here:
let firstChoice: string = "";

function setup() {
    createCanvas(600, 450);
    let smallerSide = min(height, width);
    background("white");
    noStroke();
    textAlign(CENTER, CENTER);

    fill("yellow");
    rect(0, 0, width / 3, height);
    fill("blue");
    rect(width / 3, 0, width / 3, height);
    fill("red");
    rect(width / 3 * 2, 0, width / 3, height);

    textSize(smallerSide / 3);

    text("🪨", width / 6, height / 3);
    text("✂️", width * 0.5, height / 3);
    text("📄", width / 3 * 2.5, height * 0.3);

}

function mouseClicked() {
    fill(0);
    rect(0, height * 0.8, width,height+0.2);
    

    if(mouseX<)
}
