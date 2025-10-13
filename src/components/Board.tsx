import React from 'react';
import Square from './Square';
import { calculateWinner } from '../utils/calculateWinner';

type Props = {
  xIsNext: boolean;
  squares: (string | null)[];
  onPlay: (nextSquares: (string | null)[]) => void;
};

const Board: React.FC<Props> = ({ xIsNext, squares, onPlay }) => {
  function handleClick(i: number) {
    if (calculateWinner(squares) || squares[i]) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  const status = winner ? `Winner: ${winner}` : `Next player: ${xIsNext ? 'X' : 'O'}`;

  return (
    <>
      <div className="status">{status}</div>
      {[0, 3, 6].map((rowStart) => (
        <div className="board-row" key={rowStart}>
          {[0, 1, 2].map((offset) => {
            const i = rowStart + offset;
            return (
              <Square key={i} value={squares[i]} onSquareClick={() => handleClick(i)} />
            );
          })}
        </div>
      ))}
    </>
  );
};

export default Board;
