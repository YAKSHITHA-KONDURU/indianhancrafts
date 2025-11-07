import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories, regions } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'All'
  );
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesRegion =
        selectedRegion === 'All' || product.region === selectedRegion;
      const matchesPrice =
        priceRange === 'All' ||
        (priceRange === 'Under 1000' && product.price < 1000) ||
        (priceRange === '1000-3000' &&
          product.price >= 1000 &&
          product.price <= 3000) ||
        (priceRange === '3000-5000' &&
          product.price > 3000 &&
          product.price <= 5000) ||
        (priceRange === 'Above 5000' && product.price > 5000);
      const matchesSearch =
        searchQuery === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      return (
        matchesCategory && matchesRegion && matchesPrice && matchesSearch
      );
    });
  }, [selectedCategory, selectedRegion, priceRange, searchQuery]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchParams({ category });
  };

  return (
    <div className="shop-page">
      <div className="shop-header">
        <div className="container">
          <h1 className="page-title">Shop Handmade Products</h1>
          <p className="page-subtitle">
            Discover authentic Indian handicrafts from skilled artisans
          </p>
        </div>
      </div>

      <div className="shop-content">
        <div className="container">
          <div className="shop-layout">
            {/* Filters Sidebar */}
            <aside className="filters-sidebar">
              <div className="filter-section">
                <h3>Search</h3>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>

              <div className="filter-section">
                <h3>Category</h3>
                <div className="filter-options">
                  {categories.map((category) => (
                    <label key={category} className="filter-option">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selectedCategory === category}
                        onChange={() => handleCategoryChange(category)}
                      />
                      <span>{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-section">
                <h3>Region</h3>
                <div className="filter-options">
                  {regions.map((region) => (
                    <label key={region} className="filter-option">
                      <input
                        type="radio"
                        name="region"
                        value={region}
                        checked={selectedRegion === region}
                        onChange={(e) => setSelectedRegion(e.target.value)}
                      />
                      <span>{region}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-section">
                <h3>Price Range</h3>
                <div className="filter-options">
                  {['All', 'Under 1000', '1000-3000', '3000-5000', 'Above 5000'].map(
                    (range) => (
                      <label key={range} className="filter-option">
                        <input
                          type="radio"
                          name="price"
                          value={range}
                          checked={priceRange === range}
                          onChange={(e) => setPriceRange(e.target.value)}
                        />
                        <span>{range === 'All' ? 'All Prices' : `₹${range}`}</span>
                      </label>
                    )
                  )}
                </div>
              </div>

              <button
                className="clear-filters-btn"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedRegion('All');
                  setPriceRange('All');
                  setSearchQuery('');
                  setSearchParams({});
                }}
              >
                Clear All Filters
              </button>
            </aside>

            {/* Products Grid */}
            <div className="products-section">
              <div className="products-header">
                <p className="results-count">
                  {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
                </p>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="products-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="no-products">
                  <p>No products found matching your criteria.</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSelectedRegion('All');
                      setPriceRange('All');
                      setSearchQuery('');
                      setSearchParams({});
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;

