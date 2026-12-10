function setup() {
  createCanvas(600, 400);
  background("lightblue");
}
let clickPositions:string="0/0"
function mouseClicked() {
clickPositions=`${clickPositions},${mouseX}/${mouseY}`;
text(clickPositions, width/10, height*0.1,15 ,15);
}
