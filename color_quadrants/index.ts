let patrik:number
let papafrita :number
let husshusshuss:number

function setup() {
    createCanvas(550, 450);
    background("black");
   papafrita=floor(random(1,6));
   patrik=min(width,height);
   husshusshuss=patrik/10
    noStroke();

    // <<< Add your code here

    noStroke();
    fill("white");
    if (papafrita===1){
    circle(width/2,height/2,husshusshuss);
    }else if (papafrita===2){
        circle(width*0.75,height/2,husshusshuss);
        circle(width*0.25,height/2,husshusshuss);
    }else if(papafrita===3){
        circle(width*0.25,height*0.75,husshusshuss);
        circle(width*0.75,height*0.75,husshusshuss);
        circle(width/2,height/4,husshusshuss);
    }else if(papafrita===4){
        circle(width*0.9,height*0.9,husshusshuss);
        circle(width*0.1,height*0.9,husshusshuss);
        circle(width*0.1,height*0.1,husshusshuss);
        circle(width*0.9,height*0.1,husshusshuss);
    }else if (papafrita===5){     
        circle(width*0.9,height*0.1,husshusshuss);
        circle(width*0.1,height*0.9,husshusshuss);
        circle(width*0.1,height*0.1,husshusshuss);
        circle(width*0.9,height*0.9,husshusshuss);
        circle(width/2,height/2,husshusshuss);

    }




}

