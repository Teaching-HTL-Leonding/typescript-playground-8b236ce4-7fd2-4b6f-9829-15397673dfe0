function setup() {
    createCanvas(600,450);
    background(0,0,0);

    stroke("yellow");
    strokeWeight(2);
    line(0,height/3,width,height/3);
    line(0,height/3*2,width,height/3*2);
    line(width/3,height,width/3,0);
    line(width/3*2,height,width/3*2,0);
}

function mouseClicked () {
    const isLeft: boolean= mouseX<width/3;
    const isRight:boolean=mouseX>width/3*2;


    const isTop: boolean =mouseY<height/3
    const isBottom:boolean=mouseY>height/3*2

    textSize(90);
    if (isLeft) {

        if(isTop){
            text("⛈️",30,30,width/3,height/3)
        }
    }

} 