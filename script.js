console.log("hello world")

function changeLetter(letter) {
    tester.textContent = letter;
}

let currentSize = 15
function changeFontSize(delta){
    currentSize = currentSize + delta;

    if (currentSize < 5) {
        currentSize = 5;
    }
    tester.style.fontSize = `${currentSize}px`;

    console.log(currentSize);
}   // ← closes changeFontSize here

function randomBackground() {
    document.body.style.backgroundColor = Math.random() < 0.5 ? "#00ff99" : "#8800ff";
}