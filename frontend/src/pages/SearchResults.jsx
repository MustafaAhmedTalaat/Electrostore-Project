import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const SearchResults = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    axios.get('/api/products')
      .then(res => {
        setAllProducts(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (allProducts.length > 0 && query) {
      const filtered = allProducts.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else if (query === '') {
      setResults([]);
    }
  }, [query, allProducts]);

  if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '3rem' }}>Loading...</div>;

  return (
    <div className="container search-results-page">
      <div className="search-header">
        <h1>🔍 Search Results for: <span>"{query}"</span></h1>
        <p>{results.length} product{results.length !== 1 ? 's' : ''} found</p>
      </div>

      {results.length === 0 ? (
        <div className="no-results">
          <p>No products match your search.</p>
          <Link to="/products" className="btn">Browse All Products</Link>
        </div>
      ) : (
        <div className="products-grid">
          {results.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;