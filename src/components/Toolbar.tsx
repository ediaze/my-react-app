import React from 'react';
import Button from './Button';

type Props = {
  onPlayMovie: () => void;
  onUploadImage: () => void;
};

const Toolbar: React.FC<Props> = ({ onPlayMovie, onUploadImage }) => {
  return (
    <div>
      <Button onClick={onPlayMovie}>Play Movie</Button>
      <Button onClick={onUploadImage}>Upload Image</Button>
    </div>
  );
};

export default Toolbar;
