import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <h1 className="page-title">About Yakshitha</h1>
          <p className="hero-subtitle">
            Preserving Heritage, Empowering Artisans
          </p>
        </div>
      </div>

      <div className="about-content">
        <div className="container">
          <section className="mission-section">
            <h2>Our Mission</h2>
            <div className="mission-grid">
              <div className="mission-card">
                <div className="mission-icon">🎨</div>
                <h3>Supporting Artisans</h3>
                <p>
                  We work directly with skilled artisans across India, ensuring they receive 
                  fair compensation for their craftsmanship and helping preserve traditional 
                  art forms for future generations.
                </p>
              </div>
              <div className="mission-card">
                <div className="mission-icon">🌿</div>
                <h3>Sustainable Products</h3>
                <p>
                  Our products are made using eco-friendly materials and traditional techniques 
                  that have minimal environmental impact, promoting sustainable living and 
                  responsible consumption.
                </p>
              </div>
              <div className="mission-card">
                <div className="mission-icon">🏛️</div>
                <h3>Cultural Heritage</h3>
                <p>
                  Each product represents centuries of cultural heritage and artistic tradition. 
                  By supporting us, you're helping keep these beautiful traditions alive and 
                  thriving in the modern world.
                </p>
              </div>
            </div>
          </section>

          <section className="story-section">
            <div className="story-content">
              <div className="story-text">
                <h2>Our Story</h2>
                <p>
                  Yakshitha was born from a deep appreciation for Indian handicrafts and a 
                  desire to bridge the gap between talented artisans and conscious consumers. 
                  We recognized that many traditional crafts were at risk of disappearing as 
                  artisans struggled to find markets for their work.
                </p>
                <p>
                  Today, we partner with artisans from every corner of India—from the silk 
                  weavers of Karnataka to the potters of Rajasthan, from the filigree 
                  artists of Odisha to the block printers of Gujarat. Each product in our 
                  collection tells a unique story of skill, tradition, and dedication.
                </p>
                <p>
                  We believe that when you purchase a handmade product, you're not just buying 
                  an item—you're investing in a craft, supporting a family, and preserving a 
                  piece of India's rich cultural tapestry.
                </p>
              </div>
              <div className="story-image">
                <div className="story-pattern"></div>
              </div>
            </div>
          </section>

          <section className="values-section">
            <h2>Our Values</h2>
            <div className="values-list">
              <div className="value-item">
                <h3>Authenticity</h3>
                <p>Every product is genuinely handmade by skilled artisans using traditional methods.</p>
              </div>
              <div className="value-item">
                <h3>Fair Trade</h3>
                <p>We ensure artisans receive fair compensation for their work and skills.</p>
              </div>
              <div className="value-item">
                <h3>Quality</h3>
                <p>We maintain high standards, ensuring every product meets our quality expectations.</p>
              </div>
              <div className="value-item">
                <h3>Transparency</h3>
                <p>We share the stories of our artisans and the journey of each product.</p>
              </div>
              <div className="value-item">
                <h3>Sustainability</h3>
                <p>We prioritize eco-friendly materials and sustainable production practices.</p>
              </div>
              <div className="value-item">
                <h3>Community</h3>
                <p>We build lasting relationships with artisans and support their communities.</p>
              </div>
            </div>
          </section>

          <section className="impact-section">
            <h2>Our Impact</h2>
            <div className="impact-stats">
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Artisans Supported</div>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Regions Covered</div>
              </div>
              <div className="stat">
                <div className="stat-number">10,000+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat">
                <div className="stat-number">100+</div>
                <div className="stat-label">Traditional Crafts</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;

