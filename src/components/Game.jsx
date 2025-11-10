import { useState } from "react";
import Board from "./Board";

function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentPosition, setCurrentPosition] = useState([]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares, index) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    const nextPosition = [...currentPosition.slice(0, currentMove + 1), index];
    console.log(nextPosition);
    setCurrentPosition(nextPosition);
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0){
      const x = Math.floor(currentPosition[move - 1] / 3);
      const y = currentPosition[move - 1] % 3;
      description = `(${x}, ${y})`;
    } else {
      description = "Go to game start";
    }

    return (
      <li key={move}>
        <p>You are at move #{move}
          <button 
            className="move-btn"
            onClick={() => jumpTo(move)}
          >
            {description}
          </button>
        </p>
      </li>
    );
  });

  const sortedMoves = isAscending ? moves : moves.reverse();

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <button onClick={() => setIsAscending(!isAscending)}>
          Sort: {isAscending ? "Asending" : "Descending"}
        </button>
        <ol>{sortedMoves}</ol>
      </div>
    </div>
  );
}

export default Game;