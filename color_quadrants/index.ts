function setup() {
    createCanvas(600, 450);
    background("black");
    noStroke();

    fill("blue");
    rect(0,0,width/2,height/2);
    fill("red");
    rect(width/2,0,width/2,height/2);
    fill("green");
    rect(0,height/2,width/2,height/2);
    fill("yellow");
    rect(width/2,height/2,width/2,height/2);


}
let message:string

function mouseClicked() {
fill("black");
rect(width*0.75/2,height/2*0.75,width/4,height/4);

if (mouseX<width/2 && mouseY<height/2){
    message="blue"
}

else if (mouseX>width/2&& mouseY<height/2){
    message="red";
}

else if (mouseY>height/2 && mouseX<width/2){
    message="green";
}
    

    else if (mouseY>height/2 && mouseX>width/2){
        message="yellow";
    }

    fill("white");
textAlign(CENTER,CENTER);

text(message,width/2,height/2);

}