
// ב
let words = [
    "apple",
    "banana",
    "orange",
    "grapes",
    "lemon",
    "peach",
    "cherry",
    "mango",
    "melon",
    "kiwi"
];
let word = "";
let hiddenWord = "";
let wrongGuesses = 0;
let startDate;
let guessedLetters = [];

function start() {
    if (words.length === 0) {
    document.body.innerHTML = "<h2>נגמרו המילים!</h2>";
    return;
}
    const randomIndex = Math.floor(Math.random() * words.length);
word = words[randomIndex];
words.splice(randomIndex, 1);
    startDate = new Date();
    hiddenWord = "_".repeat(word.length);
    render();
    guessedLetters = [];
    wrongGuesses = 0;
}

function renderWord() {
    document.body.innerHTML += `<p>${hiddenWord.split("").join(" ")}</p>`;
}
function secondsFromDate(date) {
    const now = new Date();
    const difference = now - date;
    const millisecondsPerSecond = 1000;

    return Math.floor(difference / millisecondsPerSecond);
}

function renderImage() {
    document.body.innerHTML += `<img src="images/${wrongGuesses}.svg">`;
}

function renderKeyboard() {
    for (let i = "a".charCodeAt(0); i <= "z".charCodeAt(0); i++) {
        let letter = String.fromCharCode(i);
        document.body.innerHTML += `<button onclick="chooseLetter('${letter}')" ${guessedLetters.includes(letter) ? "disabled" : ""}>${letter}</button>`;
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
            document.body.innerHTML += `<h2>You won! ${formatDuration(secondsFromDate(startDate))}</h2>`;
        } else {
            document.body.innerHTML += `<h2>Game over! ${formatDuration(secondsFromDate(startDate))}</h2>`;
        }

        document.body.innerHTML += `<p>The word was: ${word}</p>`;
        document.body.innerHTML += `<button onclick="start()">משחק חדש</button>`;
    }
}

function chooseLetter(letter) {
    letter = letter.toLowerCase();
guessedLetters.push(letter);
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
function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    let result = "";

    if (minutes === 1) {
        result = "דקה";
    } else if (minutes > 1) {
        result = minutes + " דקות";
    }

    if (remainingSeconds > 0) {
        if (result !== "") {
            result += " ו-";
        }

        if (remainingSeconds === 1) {
            result += "שנייה";
        } else {
            result += remainingSeconds + " שניות";
        }
    }

    if (result === "") {
        result = "0 שניות";
    }

    return result;
}

start();
