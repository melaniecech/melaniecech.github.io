
let secretCode = "";
let attempts = 8;
let gameFinished = false;

const guessInput = document.getElementById("guess");
const submitButton = document.getElementById("submit");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const history = document.getElementById("history");

function generateCode() {
    // Generate four different random digits.
    const digits = [];

    while (digits.length < 4) {
        const digit = Math.floor(Math.random() * 10).toString();

        if (!digits.includes(digit)) {
            digits.push(digit);
        }
    }

    return digits.join("");
}

function startGame() {
    secretCode = generateCode();
    attempts = 8;
    gameFinished = false;

    attemptsDisplay.textContent = attempts;
    message.textContent = "Good luck! Crack the code.";
    history.innerHTML = "";
    guessInput.value = "";

    guessInput.disabled = false;
    submitButton.disabled = false;

    guessInput.focus();
}

function checkGuess() {
    if (gameFinished) return;

    const guess = guessInput.value.trim();

    if (!/^\d{4}$/.test(guess)) {
        message.textContent = "Please enter exactly 4 digits!";
        return;
    }

    if (new Set(guess).size !== 4) {
        message.textContent = "Use four different digits!";
        return;
    }

    attempts--;

    let correct = 0;
    let misplaced = 0;

    // Count correctly positioned digits.
    for (let i = 0; i < 4; i++) {
        if (guess[i] === secretCode[i]) {
            correct++;
        }
    }

    // Count digits present in the code.
    for (const digit of guess) {
        if (secretCode.includes(digit)) {
            misplaced++;
        }
    }

    misplaced -= correct;

    // Display the guess and feedback.
    const row = document.createElement("div");
    row.className = "history-row";

    for (let i = 0; i < 4; i++) {
        const digit = document.createElement("span");
        digit.className = "digit";
        digit.textContent = guess[i];

        if (guess[i] === secretCode[i]) {
            digit.classList.add("green");
        } else if (secretCode.includes(guess[i])) {
            digit.classList.add("yellow");
        }

        row.appendChild(digit);
    }

    const feedback = document.createElement("span");
    feedback.textContent =
        `${correct} correct, ${misplaced} misplaced`;

    row.appendChild(feedback);
    history.prepend(row);

    attemptsDisplay.textContent = attempts;
    guessInput.value = "";

    if (correct === 4) {
        message.textContent = "🎉 Amazing! You cracked the code!";
        finishGame();
    } else if (attempts === 0) {
        message.textContent =
            `Game over! The secret code was ${secretCode}.`;
        finishGame();
    } else {
        message.textContent =
            `Good try! ${correct} correct and ${misplaced} misplaced.`;
    }

    guessInput.focus();
}

function finishGame() {
    gameFinished = true;
    guessInput.disabled = true;
    submitButton.disabled = true;
}

submitButton.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

document.getElementById("restart").addEventListener("click", startGame);

// Start the first game.
startGame();
