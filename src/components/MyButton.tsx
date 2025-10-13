import React from 'react';
import './MyButton.css';

type Props = {
  count: number;
  onClick: () => void;
};

const MyButton: React.FC<Props> = ({ count, onClick }) => {
  return (
    <button onClick={onClick}>
      Clicked {count} times
    </button>
  );
};

export default MyButton;