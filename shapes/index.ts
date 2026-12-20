function setup() {
    createCanvas(500, 400);
    background(0);
    fill("midnightblue");

    let i: number = 10;
    while (i < 500) {
        push();
        translate(random(500), random(400));
        fill("forestgreen");
        noStroke();
        triangle(20, 30, 60, 30, 40, 0);
           fill("red");
        ellipse(40, 24, 9, 9);
        triangle(10, 60, 70, 60, 40, 10);
       fill("blue");
        ellipse(25, 50, 9, 9);
        triangle(0, 90, 80, 90, 40, 30);
        fill("brown");
        rect(30, 90, 20, 20);
            // Draw three hanging baubles.
    const baubleSize: number = 24;
    stroke("white");
    strokeWeight(2);
    line(210, 0, 210, 48);
    line(250, 0, 250, 68);
    line(290, 0, 290, 48);

    noStroke();
    fill("red");
    ellipse(210, 60, baubleSize, baubleSize);
    fill("gold");
    ellipse(250, 80, baubleSize, baubleSize);
    fill("blue");
    ellipse(290, 60, baubleSize, baubleSize);

    // Draw a snowman.
    const snowmanX: number = 95;
    const snowmanBottom: number = 360;
    const snowmanBodySize: number = 100;
    const snowmanMiddleSize: number = 70;
    const snowmanHeadSize: number = 48;
    const snowmanBodyY: number = snowmanBottom - snowmanBodySize / 2;
    const snowmanMiddleY: number = snowmanBodyY - snowmanMiddleSize / 2 + 5;
    const snowmanHeadY: number = snowmanMiddleY - snowmanHeadSize / 2 + 5;

    fill("white");
    ellipse(snowmanX, snowmanBodyY, snowmanBodySize, snowmanBodySize);
    ellipse(snowmanX, snowmanMiddleY, snowmanMiddleSize, snowmanMiddleSize);
    ellipse(snowmanX, snowmanHeadY, snowmanHeadSize, snowmanHeadSize);

    fill("black");
    ellipse(snowmanX - 9, snowmanHeadY - 5, 4, 4);
    ellipse(snowmanX + 9, snowmanHeadY - 5, 4, 4);
    ellipse(snowmanX, snowmanMiddleY - 5, 7, 7);
    ellipse(snowmanX, snowmanMiddleY + 10, 7, 7);

    fill("orange");
    triangle(
        snowmanX,
        snowmanHeadY,
        snowmanX + 15,
        snowmanHeadY + 4,
        snowmanX,
        snowmanHeadY + 7
    );

    // Draw Santa.
    const santaX: number = 400;
    const santaBodyY: number = 330;
    const santaHeadY: number = 245;

    fill("red");
    ellipse(santaX, santaBodyY, 85, 100);
    triangle(santaX - 27, santaHeadY - 10, santaX + 27, santaHeadY - 10, santaX, santaHeadY - 55);

    fill("white");
    ellipse(santaX, santaHeadY + 14, 58, 38);
    ellipse(santaX, santaHeadY - 55, 16, 16);

    fill("peachpuff");
    ellipse(santaX, santaHeadY, 40, 42);

    fill("black");
    ellipse(santaX - 8, santaHeadY - 4, 4, 4);
    ellipse(santaX + 8, santaHeadY - 4, 4, 4);

    // Draw two presents.
    fill("purple");
    rect(220, 330, 55, 45);
    fill("gold");
    rect(243, 330, 10, 45);
    rect(220, 347, 55, 8);

    fill("green");
    rect(285, 345, 55, 30);
    fill("red");
    rect(308, 345, 10, 30);
    rect(285, 356, 55, 7);

        i++;
        pop();
    }
}