function setup() {
    createCanvas(600,450);
    background("black");
    noStroke();


}
    let colorHue=5;
function mouseMoved() {
   
const smallerSide= min(width,height);
    colorMode(HSB);
    fill(colorHue,100,100);
    circle(mouseX,mouseY,smallerSide/10);
colorHue=(colorHue*+5)%360;
}
