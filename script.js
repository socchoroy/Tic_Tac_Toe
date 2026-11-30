import { Game } from "./game.js";

const players = [
  { name: "Player 1", marker: "X" },
  { name: "Player 2", marker: "O" },
];

const myGame = Game(players);
const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const resetButton = document.getElementById("reset");
const cells = document.querySelectorAll(".cell");

const updateStatus = () => {
  const status = myGame.getStatus();

  if (status === "won") {
    const winningMarker = myGame.getWinner();
    const winningPlayer = players.find(
      (player) => player.marker === winningMarker,
    );
    statusElement.textContent = `${winningPlayer.name} (${winningMarker}) wins!`;
  } else if (status === "draw") {
    statusElement.textContent = "It's a draw!";
  } else {
    const activePlayer = myGame.getActivePlayer();
    statusElement.textContent = `${activePlayer.name} (${activePlayer.marker})'s turn`;
  }
};

boardElement.addEventListener("click", (event) => {
  const cell = event.target.closest(".cell");
  if (!cell) return;

  const row = Number(cell.dataset.row);
  const col = Number(cell.dataset.col);
  const activePlayer = myGame.getActivePlayer();
  const moveSuccessful = myGame.playTurn(row, col);

  if (!moveSuccessful) return;

  cell.textContent = activePlayer.marker;
  updateStatus();

  if (myGame.getStatus() !== "ongoing") {
    cells.forEach((boardCell) => {
      boardCell.disabled = true;
    });
  }
});

resetButton.addEventListener("click", () => {
  myGame.resetGame();
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
  });
  updateStatus();
});

updateStatus();
