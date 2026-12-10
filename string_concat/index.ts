function setup() {
  createCanvas(600, 450);
  background("lightblue");
}
let clickPositions: string= "0/0";
function mouseClicked() {
clickPositions=`${clickPositions},${mouseX}/${mouseY}`;
text(clickPositions,width/10,height/10,width,height-10);





}
      