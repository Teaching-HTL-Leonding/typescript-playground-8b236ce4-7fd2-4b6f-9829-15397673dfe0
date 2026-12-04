function setup() {
    createCanvas(600,450);
    background(172,192,252);
    circle(mouseX, mouseY, smallerSide / 20);
    colourHue = colourHue % 365
}

let clickPositions: string = "0/0"


function mouseClicked() {
    clickPositions = `${clickPositions},${mouseX}/${mouseY}`
    text(clickPositions, width / 10, height / 20);


}


let snap: number = 40;
const smallerSide: number = min(mouseX, mouseY);
let colourHue = 2;


