import Square from "./Square"
import calculateWinner from "../utils/calculateWinner";

function Board({ xIsNext, squares, onPlay }) {
  const nRows = 3;
  const nCols = 3;

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares).winner) {
      return;
    }

    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares, i);
  }

  const {winner, line} = calculateWinner(squares);
  let status;
  if (winner){
    status = "Winner: " + winner;
  } else if (!squares.includes(null)){
    status = "Draw!";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  const board = [];
  for (let i = 0; i < nRows; i++){
    const cols = [];
    for (let j = 0; j < nCols; j++){
      const index = i * nRows + j;
      const highlight = line && line.includes(index);
      cols.push(
        <Square 
          key={index}
          value={squares[index]}
          onSquareClick={() => handleClick(index)}
          highlight={highlight}
        />
      );
    }
    board.push(
      <div key={i} className="board-row">
        {cols}
      </div>
    );
  }

  return (
    <>
      <div className="status">{status}</div>
      {board}
    </>
  );
}

export default Board;