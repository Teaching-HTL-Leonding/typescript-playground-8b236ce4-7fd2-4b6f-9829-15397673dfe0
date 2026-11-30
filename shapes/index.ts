function setup() {
    createCanvas(600,450);
    background(203,153,63);
   
    
    }

function mouseMoved() {
    const x : number = round(mouseX/snap)*snap;
const y : number = round(mouseY/snap)*snap;
fill("red");
circle(mouseX,mouseY,smallerSide/20);
}



function mouseClicked() {


}


let snap: number= 40;
const smallerSide: number = min(mouseX,mouseY);