import { GameBoard } from "./gameboard.js";

import { checkWinner, checkDraw } from "./rules.js";

const Game = (players) => {
  const gameBoard = GameBoard();
  let activePlayerIndex = 0;
  let gameStatus = "ongoing"; // 'ongoing', 'won', 'draw'
  let winner = null;

  const playTurn = (row, col) => {
    if (gameStatus !== "ongoing") {
      return false;
    }
    const activePlayer = players[activePlayerIndex];
    const moveSuccessful = gameBoard.placeMarker(row, col, activePlayer.marker);
    if (!moveSuccessful) {
      return false;
    }
    const currentBoard = gameBoard.getBoard();
    const winningPlayer = checkWinner(currentBoard);
    if (winningPlayer) {
      gameStatus = "won";
      winner = winningPlayer;
    } else if (checkDraw(currentBoard)) {
      gameStatus = "draw";
    } else {
      activePlayerIndex = (activePlayerIndex + 1) % players.length;
    }
    return true;
  };

  const getActivePlayer = () => {
    return players[activePlayerIndex];
  };
  const getStatus = () => {
    return gameStatus;
  };

  const getWinner = () => {
    return winner;
  };
  const resetGame = () => {
    gameBoard.resetBoard();
    activePlayerIndex = 0;
    gameStatus = "ongoing";
    winner = null;
  };
  return {
    playTurn,
    getActivePlayer,
    getStatus,
    getWinner,
    resetGame,
  };
};

export { Game };
