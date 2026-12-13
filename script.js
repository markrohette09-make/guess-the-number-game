let secretNumber;
let attempts = 0;
let bestScore = null;
let gameRunning = false;
let won = false;
let currentResolver = null;

// START GAME
async function startGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;
    won = false;
    gameRunning = true;

    document.getElementById("attempts").textContent = attempts;
    document.getElementById("secretDisplay").textContent = "? ? ?";
    document.getElementById("message").textContent =
        "Game started! Make your first guess.";

    document.getElementById("guessInput").disabled = false;
    document.getElementById("submitBtn").disabled = false;

    document.getElementById("startBtn").textContent = "NEW GAME";

    document.getElementById("guessInput").value = "";
    document.getElementById("guessInput").focus();

    // WHILE LOOP
    while (gameRunning && !won) {

        let guess = await new Promise(resolve => {
            currentResolver = resolve;
        });

        if (!gameRunning) {
            break;
        }

        attempts++;

        document.getElementById("attempts").textContent = attempts;

        if (guess < secretNumber) {

            document.getElementById("message").textContent =
                "TOO LOW! Try a higher number.";

        } else if (guess > secretNumber) {

            document.getElementById("message").textContent =
                "TOO HIGH! Try a lower number.";

        } else {

            won = true;

            document.getElementById("message").textContent =
                "CORRECT! YOU WIN!";

            document.getElementById("secretDisplay").textContent =
                secretNumber;

            if (bestScore === null || attempts < bestScore) {
                bestScore = attempts;

                document.getElementById("bestScore").textContent =
                    bestScore;
            }

            document.getElementById("guessInput").disabled = true;
            document.getElementById("submitBtn").disabled = true;

            document.getElementById("startBtn").textContent = "PLAY AGAIN";
        }
    }
}

// SUBMIT GUESS
function submitGuess() {

    const input = document.getElementById("guessInput");
    const guess = Number(input.value);

    if (
        input.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {

        document.getElementById("message").textContent =
            "Enter a valid number from 1 to 100!";

        return;
    }

    if (currentResolver) {

        const resolve = currentResolver;
        currentResolver = null;

        resolve(guess);
    }

    input.value = "";
    input.focus();
}

// ENTER KEY SUPPORT
document.getElementById("guessInput").addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            submitGuess();
        }

    }
);
