
// ב
let word = "Apple";
let hiddenWord = "";
let wrongGuesses = 0;

function start() {
    hiddenWord = "_".repeat(word.length);
    render();
}

function renderWord() {
    document.body.innerHTML += `<p>${hiddenWord.split("").join(" ")}</p>`;
}

function renderImage() {
    document.body.innerHTML += `<img src="images/${wrongGuesses}.svg">`;
}

function renderKeyboard() {
    for (let i = "a".charCodeAt(0); i <= "z".charCodeAt(0); i++) {
        let letter = String.fromCharCode(i);
        document.body.innerHTML += `<button onclick="chooseLetter('${letter}')">${letter}</button>`;
    }
}

function render() {
    document.body.innerHTML = "";

    renderImage();

    if (hiddenWord !== word && wrongGuesses < 7) {
        renderKeyboard();
        renderWord();
    } else {
        if (hiddenWord === word) {
            document.body.innerHTML += "<h2>You won!</h2>";
        } else {
            document.body.innerHTML += "<h2>Game over!</h2>";
        }

        document.body.innerHTML += `<p>The word was: ${word}</p>`;
    }
}

function chooseLetter(letter) {
    let lowerWord = word.toLowerCase();
    let lowerLetter = letter.toLowerCase();
    let position = lowerWord.indexOf(lowerLetter);

    if (position === -1) {
        wrongGuesses++;
    } else {
        while (position !== -1) {
            hiddenWord =
                hiddenWord.substring(0, position) +
                word.charAt(position) +
                hiddenWord.substring(position + 1);

            position = lowerWord.indexOf(lowerLetter, position + 1);
        }
    }

    render();
}

start();
