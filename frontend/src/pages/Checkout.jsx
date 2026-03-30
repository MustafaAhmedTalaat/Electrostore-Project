import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import axios from 'axios';

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    phone: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert('Cart is empty');
    setSubmitting(true);
    try {
      await axios.post('/api/orders', {
        customer: form,
        items: cart.map(i => ({ id: i.id, name: i.name, quantity: i.quantity, price: i.price })),
        total: totalPrice
      });
      clearCart();
      alert('Order placed successfully! Thank you.');
      navigate('/');
    } catch (error) {
      console.error(error);
      alert('Error placing order. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return <div className="container empty-cart"><h2>No items to checkout</h2><Link to="/products">Shop now</Link></div>;
  }

  return (
    <div className="container">
      <h1>Checkout</h1>
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-group"><label>Full Name *</label><input name="fullName" required onChange={handleChange} /></div>
          <div className="form-group"><label>Email *</label><input type="email" name="email" required onChange={handleChange} /></div>
          <div className="form-group"><label>Address *</label><input name="address" required onChange={handleChange} /></div>
          <div className="form-group"><label>City *</label><input name="city" required onChange={handleChange} /></div>
          <div className="form-group"><label>Phone *</label><input name="phone" required onChange={handleChange} /></div>
          <button type="submit" className="btn" disabled={submitting}>{submitting ? 'Processing...' : 'Place Order'}</button>
        </form>
        <div className="order-summary">
          <h3>Order Summary</h3>
          {cart.map(item => <div key={item.id}>{item.name} x{item.quantity} = ${(item.price * item.quantity).toFixed(2)}</div>)}
          <hr /><strong>Total: ${totalPrice.toFixed(2)}</strong>
        </div>
      </div>
    </div>
  );
};

export default Checkout;