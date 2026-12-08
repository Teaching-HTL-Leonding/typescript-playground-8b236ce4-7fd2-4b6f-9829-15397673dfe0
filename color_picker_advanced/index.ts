function setup() {
    createCanvas(360,200);
    colorMode(HSB);
    background("blue");

}

function mouseMoved() {
    fill (mouseX,mouseY,100)
    rect(width,height/2,width,height/2)
}

function mouseClicked() {
    
    text(`H:${mouseX},S:${mouseY},B:100`,0,height*0.9)
}
