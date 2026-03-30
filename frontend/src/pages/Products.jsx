import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/products')
      .then(res => {
        setProducts(res.data);
        setFilteredProducts(res.data);
        
        // استخراج الفئات الفريدة من المنتجات
        const uniqueCategories = ['all', ...new Set(res.data.map(p => p.category))];
        setCategories(uniqueCategories);
        
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  // دالة التصفية عند تغيير الفئة
  const filterByCategory = (category) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product => product.category === category);
      setFilteredProducts(filtered);
    }
  };

  if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '2rem' }}>Loading...</div>;

  // حساب عدد المنتجات في كل فئة (للعرض)
  const getCategoryCount = (category) => {
    if (category === 'all') return products.length;
    return products.filter(p => p.category === category).length;
  };

  return (
    <div className="container">
      <h1 style={{ margin: '2rem 0 1rem' }}>All Electronics</h1>
      
      {/* فلتر الكاتيجوري */}
      <div className="filter-section">
        <div className="filter-title">Filter by Category:</div>
        <div className="filter-buttons">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => filterByCategory(cat)}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
            >
              {cat === 'all' ? 'All' : cat}
              <span className="filter-count">({getCategoryCount(cat)})</span>
            </button>
          ))}
        </div>
      </div>

      {/* عرض المنتجات المصفاة */}
      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <p>No products found in this category.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;