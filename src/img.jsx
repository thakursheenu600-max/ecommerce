import React from 'react';
import images from images;

const productData = {
  title: 'Modern Chair',
  thumbnail: 'https://via.placeholder.com/300',
  description: 'A stylish and comfortable chair perfect for modern interiors.',
  category: 'Furniture',
  price: 129.99,
  discountPercentage: 15,
  rating: 4.5,
  stock: 32,
  brand: 'FurniCo',
  tags: ['Comfort', 'Stylish', 'Ergonomic'],
  images: [
    'https://via.placeholder.com/300x200?text=Image+1',
    'https://via.placeholder.com/300x200?text=Image+2',
    'https://via.placeholder.com/300x200?text=Image+3',
    'https://via.placeholder.com/300x200?text=Image+4'
  ]
};

function img() {
  return (
    <div style={{ padding: '40px', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <images data={productData} />
    </div>
  );
}

export default img;
