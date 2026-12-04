function setup() {
    createCanvas(600, 450);
    background(0, 0, 0);

    stroke("yellow");
    strokeWeight(2);
    line(0, height / 3, width, height / 3);
    line(0, height / 3 * 2, width, height / 3 * 2);
    line(width / 3, height, width / 3, 0);
    line(width / 3 * 2, height, width / 3 * 2, 0);
    textAlign(CENTER, CENTER);
}
function mouseClicked() {
    const isLeft: boolean = mouseX < width / 3;
    const isRight: boolean = mouseX > width / 3 * 2;


    const isTop: boolean = mouseY < height / 3;
    const isBottom: boolean = mouseY > height / 3 * 2;

    textSize(90);
    if (isLeft) {
        if (isTop) {
            text("👼", 0, 0, width / 3, height / 3)
        } else if (isBottom) {
            text("👼", 0, height / 3 * 2, width / 3, height / 3);
        } else {
            text("👼", 0, height / 3, width / 3, height / 3);

        }
    }

    else if (isRight) {
        if (isTop) {
            text("👼", width / 3 * 2, 0, width / 3, height / 3);
        } else if (isBottom) {
            text("👼", width * 2 / 3, height / 3 * 2, width / 3, height / 3);
        } else {
            text("👼", width / 3 * 2, height / 3, width / 3, height / 3);
        }


    } else {
        if (isTop) {
            text("👼", width / 3, 0, width / 3, height / 3);
        } else if (isBottom) {
            text("👼", width / 3, height / 3 * 2, width / 3, height / 3);
        } else {
            text("👼", width / 3, height / 3, width / 3, height / 3);

        }

    }








}


/*else if (isTop) {
    text("⛈️", 0, height / 3, width / 3, height / 3);
 







/*if(isTop){
    text("⛈️",0,0,width/3,height/3);
} else if(isBottom){
text("⛈️"0, height/3*2,width/3*height/3*2);
} else if (isRight){
text("⛈️"height/3*2,height/3,width/3*2,height)
}
else if (isLeft){
text("⛈️"height/3,)}*/






































































































































































































































































































