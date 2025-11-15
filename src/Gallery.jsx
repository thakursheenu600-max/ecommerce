import React, { useState } from 'react';

const Gallery = ({ images }) => {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < images.length - 1) {
      setIndex(index + 1);
    }
  };

  const handlePrevious = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <div style={{ textAlign: 'center', maxWidth: '500px', margin: 'auto' }}>
      <button onClick={handlePrevious} disabled={index === 0}>Previous</button>

      <div style={{ margin: '20px 0' }}>
        <img 
          src={images[index]} 
          alt={`Image ${index + 1}`} 
          style={{ width: '100%', borderRadius: '8px' }} 
        />
      </div>

      <button onClick={handleNext} disabled={index === images.length - 1}>Next</button>
    </div>
  );
};

export default Gallery;
