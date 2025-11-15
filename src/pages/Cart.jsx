import React from 'react';
import { useCart } from './CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, total, clearCart } = useCart();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Your Cart</h1>
      <Link to="/">Back to Products</Link>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <img src={item.thumbnail} alt={item.title} style={{ width: '80px', marginRight: '10px' }} />
              <div style={{ flex: 1 }}>
                <h4>{item.title}</h4>
                <p>${item.price}</p>
              </div>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
          <h3>Total: ${total.toFixed(2)}</h3>
          <button onClick={clearCart} style={{ marginTop: '10px' }}>Clear Cart</button>
        </>
      )}
    </div>
  );
};

export default Cart;
