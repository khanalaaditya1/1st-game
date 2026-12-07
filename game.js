
const choices = ["rock", "paper", "scissors"];

let score = 0;

const buttons = document.querySelectorAll(".choice");
const scoreDisplay = document.querySelector("#score");
const resultText = document.querySelector("#result-text");

// Computer's random choice
function computerPlay() {
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Game logic
function playGame(playerChoice) {

    const computerChoice = computerPlay();

    if (playerChoice === computerChoice) {
        resultText.textContent = "It's a Draw!";
    }

    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        resultText.textContent = "You Win!";
        score++;
    }

    else {
        resultText.textContent = "Computer Wins!";
    }

    scoreDisplay.textContent = score;

    resultText.textContent +=
        ` You: ${playerChoice} | Computer: ${computerChoice}`;
}

// Button click events
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const playerChoice = button.dataset.choice;

        playGame(playerChoice);

    });

});
