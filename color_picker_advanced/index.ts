function setup() {
    createCanvas(360,200);
    background(0);
}

function mouseMoved() {
    colorMode(HSB);
        fill(mouseX,100,mouseY);
    rect(0,0,width,height/2);
}

function mouseClicked() {
    colorMode(RGB);
    background(0);
    fill(255);
    text(`H:${mouseX}S:100,B:${mouseY}`,width*0.1,height*0.9);
}
