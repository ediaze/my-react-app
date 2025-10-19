import React from 'react';

type Props = {
  url: string;
  alt: string;
};

const SculptureImage: React.FC<Props> = ({ url, alt }) => (
  <img src={url} alt={alt} />
);

export default SculptureImage;
