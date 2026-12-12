// <<< Add global variables here (if needed). One (probably useful)
//     sample global variable is already included here:
let firstChoice: string = "";
let secoundChoice: string = "";
let message: string;
function setup() {
    createCanvas(600, 450);
    let smallerSide = min(width, height);
    background("white");
    noStroke();
    textAlign(CENTER, CENTER);
    fill(255, 0, 0);
    rect(0, 0, width / 3, height);
    fill(0, 255, 0);
    rect(width / 3, 0, width / 3, height);
    textSize(smallerSide / 3)
    text("🪨", width / 6, height * 0.3);
    text("📄", width / 2, height * 0.3);
    text("✂️", width / 3 * 2.5, height * 0.3);

}

function mouseClicked() {
    fill(0);
    rect(0, height * 0.8, width, height * 0.2);

    /* textSize(20);
     fill(255);
     text("Player1 plays", width / 2, height * 0.9);*/

    if (mouseX < width / 3) {
        firstChoice = "🪨";
        if (mouseX < width / 3) {
            message = "Unentschieden";
        }
        else if (mouseX > width / 3 && mouseX < width / 3 * 2) {
            message = "Player1 wins";
        }
        else {
            message = "Player2 wins";
        }

        //Wenn Player1 Schere nimmt & Player2 auch.
        //Ergebnis=unentschieden
        //Wenn Player 1 Schere nimmt & Player2 Papier.
        //Ergebnis: Player1 gewinnt.
        //Wenn Player 1 Schere nimmt & Player2 Stein.
        //Ergebnis:Payer2 gewinnt.
    }


    else if (mouseX > width / 3 && mouseX < width / 3) {
        firstChoice = "📄";

        if (mouseX > width / 3 && mouseX < width / 3 * 2) {
            message = "unentschieden";
        }
        else if (mouseX < width / 3) {
            message = "Player1 wins";
        }
        else {
            message = "Player2 wins";
        }
        //Wenn Player1 Papier nimmt & Player2 Papier.
        //Ergebnis:Unentschieden
        //Wenn Player1 Papier nimmt & Player2 Stein.
        //Ergebnis: Player1 gewinnt
        //Wenn Player1 Papier nimmt & Player2 Schere.
        //Ergebnis Spieler2 gewinnt.
    }


    else {
        firstChoice = "🪨"
        if (mouseX < width / 3) {
            message = "Unentschieden"
        }
        else if (mouseX > width / 3 * 2) {
            message = "Player1 wins"
        }
        else {
            message = "Player2 wins"
        }


        //Wenn Player1 Stein nimmt & Player2 Schere.
        //Ergebnis: Unentschieden
        //Wenn Player1 Stein nimmt & Player2 Schere.
        //Ergebnis:Player1 gewinnt
        //Wenn Player1 Schere nimmt & Player2 Stein
        textSize(20);
        fill(255);
        text(`${firstChoice},${message}`, width / 2, height * 0.9);


    }






























}
