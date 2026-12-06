function setup() {
    createCanvas(600, 450);
    colorMode(HSB);
    background(0);
}
let colorHue: number = 5


function mouseMoved() {
   fill(colorHue,100,100)
    circle(mouseX,mouseY,40)
    colorHue=(colorHue+5)%360;
}
