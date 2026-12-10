function setup() {
    createCanvas(400, 200);
    background("black");
    angleMode(DEGREES);
}

function mouseMoved() {
    background("black");
stroke("white");
noFill();
rect(0,0,mouseX,mouseY,abs(width/5));
textAlign(RIGHT);
text(`Area:${mouseX}/${mouseY}`,width/2,height*0.9);


}
