function setup() {
    createCanvas(600,450);
    background(203,153,63);
   
    
    }

function mouseMoved() {
    const x : number = round(mouseX/snap)*snap;
const y : number = round(mouseY/snap)*snap;
fill("red");
circle(mouseX,mouseY,smallerSide/20);
colourHue=(colourHue+5)%365
}

let clickPositions: string="0/0"


function mouseClicked() {
    clickPositions= `${clickPositions},${mouseX}/${mouseY}`
    text(clickPositions,width/10,height/20);


}


let snap: number= 40;
const smallerSide: number = min(mouseX,mouseY);
let colourHue = 2;
