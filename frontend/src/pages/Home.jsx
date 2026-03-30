import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/products')
      .then(res => {
        setFeatured(res.data.slice(0, 4));
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '3rem' }}>Loading...</div>;

  return (
    <>
      {/* Hero Section - بسيط وأنيق */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">ElectroShop</h1>
          <p className="hero-subtitle">Your one-stop shop for the latest electronics</p>
          <Link to="/products" className="btn hero-btn">Shop Now →</Link>
        </div>
      </section>

      {/* المنتجات المميزة */}
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <div className="products-grid">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* قسم بسيط للميزات */}
      <div className="features-section">
  <div className="container">
    <div className="features-grid">
      <div className="feature">
        <div className="feature-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.22-1.113-.615-1.53a15.04 15.04 0 00-2.084-1.795 2.054 2.054 0 00-2.183-.106 15.049 15.049 0 00-2.084 1.795 2.055 2.055 0 00-.615 1.53v.958m0 0H9.75a2.25 2.25 0 00-2.25 2.25v2.25a2.25 2.25 0 002.25 2.25h7.5a2.25 2.25 0 002.25-2.25v-2.25a2.25 2.25 0 00-2.25-2.25H9.75z" />
          </svg>
        </div>
        <h3>Free Shipping</h3>
        <p>On orders $50+</p>
      </div>
      <div className="feature">
        <div className="feature-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
          </svg>
        </div>
        <h3>30-Day Returns</h3>
        <p>Easy returns</p>
      </div>
      <div className="feature">
        <div className="feature-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
        </div>
        <h3>Secure Payment</h3>
        <p>100% safe</p>
      </div>
    </div>
  </div>
</div>
    </>
  );
};

export default Home;