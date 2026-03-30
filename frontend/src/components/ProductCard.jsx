import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <div className="product-title">{product.name}</div>
        <div className="product-price">${product.price}</div>
        <Link to={`/product/${product.id}`} className="btn-outline-custom">
          View Details <span className="arrow-icon">→</span>
        </Link>
        <button onClick={() => addToCart(product)} className="btn">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;