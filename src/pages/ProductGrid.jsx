import React from 'react';
import { useCart } from './CartContext';
import { Link } from 'react-router-dom';
import products from '../data';

const ProductGrid = () => {
  const { addToCart } = useCart();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Products</h1>
      <Link to="/cart">Go to Cart</Link>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
            <Link to={`/product/${product.id}`} style={{ display: 'block' }}>    
                    <img src={product.thumbnail} alt={product.title} style={{ width: '100%' }} />
                    </Link>
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
