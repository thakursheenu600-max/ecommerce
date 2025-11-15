import React from 'react';
import products from './data';
import Gallery from './Gallery';

function Gal() {
  // Flatten all images from the 30 products into one array
  const allImages = products.flatMap(product => product.images);

  return (
    <div>
      <Gallery images={allImages} />
    </div>
  );
}

export default Gal;
