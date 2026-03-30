import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { cart, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container empty-cart">
        <h2>🛒 Your cart is empty</h2>
        <Link to="/products" className="btn">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-container">
        {cart.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
        <div className="cart-footer">
          <div className="total">Total: ${totalPrice.toFixed(2)}</div>
          <div className="cart-actions">
            <button onClick={clearCart} className="btn btn-outline">Clear Cart</button>
            <Link to="/checkout" className="btn">Proceed to Checkout →</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;