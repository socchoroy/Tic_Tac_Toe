import { Game } from "./game.js";

import { boardIsFull, checkWinner, checkDraw } from "./rules.js";

const player1 = { name: "Player 1", marker: "X" };
const player2 = { name: "Player 2", marker: "O" };

const game = new Game(player1, player2);

const statusElement = document.getElementById("status");

let currentPlayer = "X";
let gameOver = false;
if (checkWinner(game.board) || checkDraw(game.board)) {
  gameOver = true;
  statusElement.textContent = checkWinner(game.board)
    ? `${checkWinner(game.board)} wins!`
    : "It's a draw!";
} else {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusElement.textContent = `Current Player: ${currentPlayer}`;
}
