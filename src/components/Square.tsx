import React from 'react';

type Props = {
  value: string | null;
  onSquareClick: () => void;
};

const Square: React.FC<Props> = ({ value, onSquareClick }) => {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
};

export default Square;