import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const featuredProducts = products.slice(0, 6);
  const categories = ['Textiles', 'Home Decor', 'Jewelry', 'Eco-Friendly'];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Bringing Indian Traditions to Your Doorstep</h1>
          <p className="hero-subtitle">
            Discover authentic handmade products crafted by skilled Indian artisans. 
            Each piece tells a story of tradition, culture, and craftsmanship.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn btn-primary">
              Shop Now
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-pattern"></div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/shop?category=${category}`}
                className="category-card"
              >
                <div className="category-icon">
                  {category === 'Textiles' && '🧵'}
                  {category === 'Home Decor' && '🏺'}
                  {category === 'Jewelry' && '💎'}
                  {category === 'Eco-Friendly' && '🌿'}
                </div>
                <h3>{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">
            Handpicked treasures from our collection
          </p>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="section-footer">
            <Link to="/shop" className="btn btn-outline">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Artisan Stories Section */}
      <section className="artisan-section">
        <div className="container">
          <h2 className="section-title">Supporting Indian Artisans</h2>
          <div className="artisan-content">
            <div className="artisan-text">
              <p>
                Every product you purchase directly supports skilled artisans across India, 
                helping preserve traditional crafts and providing sustainable livelihoods.
              </p>
              <p>
                From the intricate weaves of Karnataka to the terracotta pottery of Rajasthan, 
                each piece is a testament to India's rich cultural heritage.
              </p>
              <Link to="/about" className="btn btn-primary">
                Our Mission
              </Link>
            </div>
            <div className="artisan-image">
              <div className="artisan-pattern"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

