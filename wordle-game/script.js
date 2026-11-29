
const words = [
    "APPLE", "BRAIN", "CHAIR", "DREAM",
    "EARTH", "FLAME", "GRAPE", "HOUSE",
    "JUICE", "LEMON", "MUSIC", "NIGHT",
    "OCEAN", "PLANT", "QUEEN", "RIVER",
    "SMILE", "TABLE", "WATER", "ZEBRA"
];

let answer;
let currentRow = 0;
let currentGuess = "";
let gameOver = false;

const board = document.getElementById("board");
const keyboard = document.getElementById("keyboard");
const message = document.getElementById("message");

const keys = [
    "QWERTYUIOP",
    "ASDFGHJKL",
    "ZXCVBNM"
];

function startGame() {
    answer = words[Math.floor(Math.random() * words.length)];
    currentRow = 0;
    currentGuess = "";
    gameOver = false;

    message.textContent = "";
    board.innerHTML = "";
    keyboard.innerHTML = "";

    for (let i = 0; i < 6; i++) {
        const row = document.createElement("div");
        row.className = "row";

        for (let j = 0; j < 5; j++) {
            const tile = document.createElement("div");
            tile.className = "tile";
            tile.id = `tile-${i}-${j}`;
            row.appendChild(tile);
        }

        board.appendChild(row);
    }

    keys.forEach((keyRow, index) => {
        const row = document.createElement("div");
        row.className = "key-row";

        if (index === 2) {
            row.appendChild(createKey("ENTER"));
        }

        for (const letter of keyRow) {
            row.appendChild(createKey(letter));
        }

        if (index === 2) {
            row.appendChild(createKey("⌫"));
        }

        keyboard.appendChild(row);
    });
}

function createKey(letter) {
    const button = document.createElement("button");
    button.className = "key";
    button.textContent = letter;

    button.addEventListener("click", () => {
        handleInput(letter);
    });

    return button;
}

function handleInput(key) {
    if (gameOver) return;

    if (key === "ENTER") {
        submitGuess();
    } else if (key === "⌫" || key === "BACKSPACE") {
        currentGuess = currentGuess.slice(0, -1);
    } else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
        currentGuess += key;
    }

    updateBoard();
}

function updateBoard() {
    for (let i = 0; i < 5; i++) {
        const tile = document.getElementById(
            `tile-${currentRow}-${i}`
        );

        tile.textContent = currentGuess[i] || "";
    }
}

function submitGuess() {
    if (currentGuess.length !== 5) {
        message.textContent = "Enter a 5-letter word!";
        return;
    }

    if (!words.includes(currentGuess)) {
        message.textContent = "Word not in the word list!";
        return;
    }

    const letterCounts = {};

    for (const letter of answer) {
        letterCounts[letter] = (letterCounts[letter] || 0) + 1;
    }

    const results = Array(5).fill("absent");

    // First check correct positions.
    for (let i = 0; i < 5; i++) {
        if (currentGuess[i] === answer[i]) {
            results[i] = "correct";
            letterCounts[currentGuess[i]]--;
        }
    }

    // Then check letters in the wrong positions.
    for (let i = 0; i < 5; i++) {
        if (results[i] === "correct") continue;

        const letter = currentGuess[i];

        if (letterCounts[letter] > 0) {
            results[i] = "present";
            letterCounts[letter]--;
        }
    }

    for (let i = 0; i < 5; i++) {
        const tile = document.getElementById(
            `tile-${currentRow}-${i}`
        );

        tile.classList.add(results[i]);

        const key = [...document.querySelectorAll(".key")]
            .find(button => button.textContent === currentGuess[i]);

        if (key) {
            const priority = {
                absent: 1,
                present: 2,
                correct: 3
            };

            const oldStatus = ["correct", "present", "absent"]
                .find(status => key.classList.contains(status));

            if (!oldStatus || priority[results[i]] > priority[oldStatus]) {
                key.classList.remove("correct", "present", "absent");
                key.classList.add(results[i]);
            }
        }
    }

    if (currentGuess === answer) {
        message.textContent = "🎉 Congratulations! You won!";
        gameOver = true;
        return;
    }

    currentRow++;
    currentGuess = "";

    if (currentRow === 6) {
        message.textContent = `Game over! The word was ${answer}.`;
        gameOver = true;
    } else {
        message.textContent = "Try again!";
    }
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        handleInput("ENTER");
    } else if (event.key === "Backspace") {
        handleInput("BACKSPACE");
    } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleInput(event.key.toUpperCase());
    }
});

document.getElementById("restart").addEventListener("click", startGame);

startGame();
