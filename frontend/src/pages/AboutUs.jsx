import React from 'react';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="container">
          <h1 className="fade-in-up">About ElectroShop</h1>
          <p className="fade-in-up delay-1">Your trusted source for cutting‑edge electronics since 2025.</p>
        </div>
      </div>

      <div className="container">
        {/* قصتنا */}
        <div className="about-story animate-on-scroll">
          <h2>Our Story</h2>
          <p>ElectroShop was born from a simple idea: <strong>make the latest technology accessible to everyone</strong>. What started as a small online store in Cairo has grown into a trusted destination for electronics lovers across Egypt and beyond. We hand-pick every product to ensure quality, innovation, and value.</p>
          <p>Today, we serve thousands of happy customers with fast shipping, secure payments, and dedicated support. Our team works tirelessly to bring you the best deals on smartphones, laptops, audio gear, and accessories.</p>
        </div>

        {/* رؤيتنا ورسالتنا */}
        <div className="about-mission-vision animate-on-scroll">
          <div className="mission-card">
            <h3>Our Mission</h3>
            <p>To empower people with technology by providing high-quality electronics at fair prices, backed by exceptional customer service and hassle-free returns.</p>
          </div>
          <div className="vision-card">
            <h3>Our Vision</h3>
            <p>To become the most loved electronics retailer in the region, known for trust, transparency, and innovation in e-commerce.</p>
          </div>
        </div>

        {/* قيمنا الأساسية */}
<div className="about-values animate-on-scroll">
  <h2>Our Core Values</h2>
  <div className="values-grid">
    <div className="value-item">
      <div className="value-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      </div>
      <h4>Transparency</h4>
      <p>Honest product descriptions and clear pricing.</p>
    </div>
    <div className="value-item">
      <div className="value-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      </div>
      <h4>Speed</h4>
      <p>Fast shipping and quick customer support responses.</p>
    </div>
    <div className="value-item">
      <div className="value-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375 7.444 2.25 12 2.25s8.25 1.847 8.25 4.125zm0 5.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125M20.25 17.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
        </svg>
      </div>
      <h4>Trust</h4>
      <p>Secure payments and 30-day return policy.</p>
    </div>
    <div className="value-item">
      <div className="value-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M21.75 6.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
        </svg>
      </div>
      <h4>Innovation</h4>
      <p>Always bringing the latest tech first.</p>
    </div>
  </div>
</div>

        {/* إحصائيات */}
        <div className="about-stats animate-on-scroll">
          <div className="stat-card"><span className="stat-number">10k+</span><span>Happy Customers</span></div>
          <div className="stat-card"><span className="stat-number">500+</span><span>Products Sold</span></div>
          <div className="stat-card"><span className="stat-number">4.9⭐</span><span>Average Rating</span></div>
          <div className="stat-card"><span className="stat-number">24/7</span><span>Customer Support</span></div>
        </div>

        {/* شهادات العملاء */}
        <div className="about-testimonials animate-on-scroll">
          <h2>💬 What Our Customers Say</h2>
          <div className="testimonials-simple">
            <div className="testi"><p>“Best online electronics store in Egypt. Fast delivery and genuine products.”</p><h4>— Mahmoud K.</h4><div className="stars">★★★★★</div></div>
            <div className="testi"><p>“I bought my MacBook from ElectroShop, saved over 2000 EGP compared to others.”</p><h4>— Nour A.</h4><div className="stars">★★★★★</div></div>
            <div className="testi"><p>“Customer service helped me immediately with a return. Highly recommend!”</p><h4>— Youssef R.</h4><div className="stars">★★★★★</div></div>
          </div>
        </div>

        {/* روابط التواصل */}
        <div className="about-contact animate-on-scroll">
          <h2>Get in Touch</h2>
          <p>Have questions? We'd love to hear from you.</p>
          <Link to="/contact" className="btn">Contact Us →</Link>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;