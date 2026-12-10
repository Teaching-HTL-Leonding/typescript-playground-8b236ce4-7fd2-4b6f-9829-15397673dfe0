



function setup() {
    createCanvas(600, 450);
    let smallerSide = min(height, width);
    background(255);
    noStroke();
    fill("red");
    rect(0, 0, width / 3, height);
    fill("green");
    rect(width / 3, 0, width / 3, height);
    fill("blue")
    rect(width / 3 * 2, 0, width / 3, height);
    textSize(smallerSide / 5)
    textAlign(CENTER, CENTER);
    text("✂️", width / 3 / 2, height / 3);
    text("🪨", width / 2, height / 3);
    text("📄", width / 3 * 2.5, height / 3);
}
let playerChoice = "0/0";
let message: string = "0/0";
function mouseClicked() {
    fill(255);
    rect(0, height * 0.8, width, height * 0.2);
    if (mouseX < width / 3) {
        playerChoice = "✂️";
    } else if (mouseX > width / 3) {
        playerChoice = "🪨";
    }else{
    playerChoice="📄";
    }
    
    
    
    text(playerChoice,width*0.5,height*0.9);








}




