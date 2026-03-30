import React from 'react';
import { useCart } from '../contexts/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <img src={item.image} alt={item.name} />
        <div>
          <h4>{item.name}</h4>
          <p>${item.price}</p>
        </div>
      </div>
      <div className="cart-item-actions">
        <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
        <span>{item.quantity}</span>
        <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
      </div>
      <div className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</div>
    </div>
  );
};

export default CartItem;