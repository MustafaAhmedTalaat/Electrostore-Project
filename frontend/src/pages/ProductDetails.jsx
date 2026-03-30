import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => navigate('/products'));
  }, [id, navigate]);

  const handleAdd = () => {
    addToCart(product, quantity);
    alert(`Added ${quantity} x ${product.name} to cart`);
  };

  if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '3rem' }}>⚡ Loading...</div>;
  if (!product) return null;

  return (
    <div className="container product-details">
      <div className="details-grid">
        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="details-info">
          <h1>{product.name}</h1>
          <p className="category">{product.category}</p>
          <p className="price">${product.price}</p>
          <p className="description">{product.description}</p>
          <div className="quantity-selector">
            <label>Quantity:</label>
            <button onClick={() => setQuantity(q => Math.max(1, q-1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(q => q+1)}>+</button>
          </div>
          <button className="btn add-to-cart-btn" onClick={handleAdd}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;