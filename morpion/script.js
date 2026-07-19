const X_CLASS = 'x';
const O_CLASS = 'o';
const WINNING_COMBINATIONS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const cellElements = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const winningMessageElement = document.getElementById('winningMessage');
const winningMessageTextElement = document.getElementById('winningMessageText');
const restartButton = document.getElementById('restartButton');
const startButton = document.getElementById('startButton');
const quitButton = document.getElementById('quitButton');
const quitButtonWinning = document.getElementById('quitButtonWinning');
const quitButtonContainer = document.getElementById('quitButtonContainer');
const setup = document.getElementById('setup');
const loader = document.getElementById('loader');
const content = document.getElementById('content');
const playerNames = document.getElementById('playerNames');
const players = document.getElementById('players');
const player1Label = document.querySelector('label[for="player1"]');
const player2Label = document.querySelector('label[for="player2"]');
const player1Input = document.getElementById('player1');
const player2Input = document.getElementById('player2');
let player1, player2;
let oTurn;

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        loader.classList.add('hidden');
        content.classList.remove('hidden');
    }, 2000); // Adjust the time as needed
});

startButton.addEventListener('click', () => {
    const player1InputValue = player1Input.value.trim();
    const player2InputValue = player2Input.value.trim();

    if (player1InputValue && player2InputValue) {
        player1 = player1InputValue;
        player2 = player2InputValue;
        playerNames.textContent = `${player1} vs ${player2}`;
        players.classList.remove('hidden');
        setup.classList.add('hidden');
        player1Label.classList.add('hidden');
        player2Label.classList.add('hidden');
        player1Input.classList.add('hidden');
        player2Input.classList.add('hidden');
        startButton.style.display = 'none';
        board.classList.remove('hidden');
        quitButtonContainer.classList.remove('hidden');
        startGame();
    } else {
        alert('Veuillez entrer les noms des deux joueurs.');
    }
});

restartButton.addEventListener('click', () => {
    winningMessageElement.classList.remove('show');
    board.classList.remove('hidden');
    startGame();
});

quitButton.addEventListener('click', () => {
    location.reload();
});

quitButtonWinning.addEventListener('click', () => {
    location.reload();
});

function startGame() {
    oTurn = false; // X always goes first
    cellElements.forEach(cell => {
        cell.classList.remove(X_CLASS);
        cell.classList.remove(O_CLASS);
        cell.removeEventListener('click', handleClick);
        cell.addEventListener('click', handleClick, { once: true });
    });
    setBoardHoverClass();
}

function handleClick(e) {
    const cell = e.target;
    const currentClass = oTurn ? O_CLASS : X_CLASS;
    placeMark(cell, currentClass);
    if (checkWin(currentClass)) {
        endGame(false);
    } else if (isDraw()) {
        endGame(true);
    } else {
        swapTurns();
        setBoardHoverClass();
    }
}

function endGame(draw) {
    if (draw) {
        winningMessageTextElement.innerText = 'Égalité!';
    } else {
        const winner = oTurn ? player2 : player1;
        winningMessageTextElement.innerText = `${winner} a gagné!`;
    }
    board.classList.add('hidden');
    winningMessageElement.classList.add('show');
}

function isDraw() {
    return [...cellElements].every(cell => {
        return cell.classList.contains(X_CLASS) || cell.classList.contains(O_CLASS);
    });
}

function placeMark(cell, currentClass) {
    cell.classList.add(currentClass);
}

function swapTurns() {
    oTurn = !oTurn;
}

function setBoardHoverClass() {
    board.classList.remove(X_CLASS);
    board.classList.remove(O_CLASS);
    if (oTurn) {
        board.classList.add(O_CLASS);
    } else {
        board.classList.add(X_CLASS);
    }
}

function checkWin(currentClass) {
    return WINNING_COMBINATIONS.some(combination => {
        return combination.every(index => {
            return cellElements[index].classList.contains(currentClass);
        });
    });
}
