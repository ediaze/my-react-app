import React from 'react';

type Props = {
  onNext: () => void;
  onToggleDetails: () => void;
  showMore: boolean;
};

const NavigationButtons: React.FC<Props> = (
    { onNext, onToggleDetails, showMore }) => (
  <>
    <button onClick={onNext}>Next</button>
    <button onClick={onToggleDetails}>
      {showMore ? 'Hide' : 'Show'} details
    </button>
  </>
);

export default NavigationButtons;
