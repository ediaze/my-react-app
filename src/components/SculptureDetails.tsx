import React from 'react';

type Props = {
  name: string;
  artist: string;
  description: string;
  index: number;
  total: number;
  showMore: boolean;
};

const SculptureDetails: React.FC<Props> = ({ 
    name, artist, description, index, total, showMore }) => (
  <>
    <h2>
      <i>{name}</i> by {artist}
    </h2>
    <h3>({index + 1} of {total})</h3>
    {showMore && <p>{description}</p>}
  </>
);

export default SculptureDetails;
