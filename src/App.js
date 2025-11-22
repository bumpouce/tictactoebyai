import React, { useState } from "react";
import Board from "./components/Board";
import { checkWinner, isDraw } from "./utils/gameLogic";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [status, setStatus] = useState("playing"); // 'playing', 'won', 'draw'
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);

  function handleCellClick(idx) {
    if (board[idx] || status !== "playing") return;
    const newBoard = board.slice();
    newBoard[idx] = currentPlayer;
    setBoard(newBoard);
    const result = checkWinner(newBoard);
    if (result.winner) {
      setStatus("won");
      setWinner(result.winner);
      setWinningLine(result.line);
    } else if (isDraw(newBoard)) {
      setStatus("draw");
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  }

  function handleNewGame() {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setStatus("playing");
    setWinner(null);
    setWinningLine([]);
  }

  let statusText = "";
  if (status === "won") {
    statusText = `Winner: ${winner}`;
  } else if (status === "draw") {
    statusText = "Draw!";
  } else {
    statusText = `Current player: ${currentPlayer}`;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Tic Tac Toe</h1>
        <div className="ttt-status">{statusText}</div>
        <Board
          board={board}
          onCellClick={handleCellClick}
          winningLine={winningLine || []}
          focusedIndex={-1} // No keyboard nav yet
        />
        <button className="ttt-newgame" onClick={handleNewGame} style={{marginTop: 16}}>
          New Game
        </button>
      </header>
    </div>
  );
}

export default App;
