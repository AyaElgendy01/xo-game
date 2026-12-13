
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

// Scoreboard elements
const scoreXText = document.getElementById("scoreX");
const scoreOText = document.getElementById("scoreO");
const drawsText = document.getElementById("draws");

// Game variables
let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

// Scores
let scoreX = 0;
let scoreO = 0;
let draws = 0;

// Winning combinations
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Update scoreboard
function updateScoreboard() {
    scoreXText.textContent = scoreX;
    scoreOText.textContent = scoreO;
    drawsText.textContent = draws;
}

// Check winner
function checkWinner() {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;

        if (
            gameState[a] !== "" &&
            gameState[a] === gameState[b] &&
            gameState[b] === gameState[c]
        ) {
            statusText.textContent = `Player ${currentPlayer} wins!`;
            gameActive = false;

            if (currentPlayer === "X") {
                scoreX++;
            } else {
                scoreO++;
            }

            updateScoreboard();
            return true;
        }
    }

    return false;
}

// Handle cell clicks
function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedIndex = Number(clickedCell.dataset.index);

    if (gameState[clickedIndex] !== "" || !gameActive) {
        return;
    }

    gameState[clickedIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.disabled = true;

    // Check for winner
    if (checkWinner()) {
        return;
    }

    // Check for draw
    if (!gameState.includes("")) {
        statusText.textContent = "It's a draw!";
        gameActive = false;

        draws++;
        updateScoreboard();
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

// Add click events to cells
cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

// Restart game
function restartGame() {
    currentPlayer = "X";
    gameActive = true;
    gameState = ["", "", "", "", "", "", "", "", ""];

    statusText.textContent = "Player X's turn";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.disabled = false;
    });
}

// Add restart event
restartButton.addEventListener("click", restartGame);

// Initialize scoreboard
updateScoreboard();
