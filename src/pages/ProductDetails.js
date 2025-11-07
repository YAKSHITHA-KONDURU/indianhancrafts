import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <button onClick={() => navigate('/shop')} className="btn btn-primary">
          Back to Shop
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate('/cart');
  };

  const images = [product.image, product.image, product.image]; // In real app, use multiple images

  return (
    <div className="product-details-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back
        </button>

        <div className="product-details-layout">
          {/* Image Gallery */}
          <div className="product-images">
            <div className="main-image">
              <img src={images[selectedImage]} alt={product.name} />
            </div>
            <div className="thumbnail-images">
              {images.map((img, index) => (
                <button
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt={`${product.name} view ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info-details">
            <div className="product-badge">{product.region}</div>
            <h1 className="product-title">{product.name}</h1>
            <p className="product-category-badge">{product.category}</p>
            <p className="product-price">₹{product.price.toLocaleString()}</p>

            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className="artisan-info">
              <h3>About the Artisan</h3>
              <p className="artisan-name">{product.artisan}</p>
              <p className="artisan-bio">{product.artisanInfo}</p>
            </div>

            <div className="quantity-selector">
              <label htmlFor="quantity">Quantity:</label>
              <div className="quantity-controls">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="quantity-btn"
                >
                  −
                </button>
                <input
                  type="number"
                  id="quantity"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="quantity-input"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
            </div>

            <div className="product-actions">
              <button onClick={handleAddToCart} className="btn btn-primary btn-large">
                Add to Cart
              </button>
              <button className="btn btn-secondary btn-large">
                Buy Now
              </button>
            </div>

            <div className="product-features">
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Authentic Handmade Product</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Direct from Artisan</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Free Shipping on orders above ₹2000</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>7-Day Return Policy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

