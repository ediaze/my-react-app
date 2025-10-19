import React, { useState } from 'react';
import { sculptureList } from '../data/sculptureList';
import NavigationButtons from './NavigationButtons';
import SculptureDetails from './SculptureDetails';
import SculptureImage from './SculptureImage';

const Gallery: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const hasNext = index < sculptureList.length - 1;

  const handleNextClick = () => {
    setIndex(hasNext ? index + 1 : 0);
  };

  const handleMoreClick = () => {
    setShowMore((prev) => !prev);
  };

  const sculpture = sculptureList[index];

  return (
    <>
      <NavigationButtons
        onNext={handleNextClick}
        onToggleDetails={handleMoreClick}
        showMore={showMore}
      />
      <SculptureDetails
        name={sculpture.name}
        artist={sculpture.artist}
        description={sculpture.description}
        index={index}
        total={sculptureList.length}
        showMore={showMore}
      />
      <SculptureImage url={sculpture.url} alt={sculpture.alt} />
    </>
  );
};

export default Gallery;
