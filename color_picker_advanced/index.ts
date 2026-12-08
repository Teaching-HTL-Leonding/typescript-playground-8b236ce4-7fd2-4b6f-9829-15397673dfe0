function setup() {
    createCanvas(360,200);
    colorMode(HSB);
    background("blue");

}

function mouseMoved() {
    fill (mouseX,mouseY,100);
    rect(0,0,width,height/2);
}

function mouseClicked() {
    background("blue");
    fill("black")
    text(`H:${mouseX},S:${mouseY},B:100`,0,height*0.9);
}
