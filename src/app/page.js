'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle, Sparkles, Globe, Users, Award, Zap } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { services } from '@/data/services';

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>Your Global Journey Starts Here</span>
            </div>
            <h1>Empowering Global Ambitions</h1>
            <p className="hero-subtitle">
              Navigate your path to international education and career success with 
              expert guidance, powerful digital tools, and personalized support.
            </p>
            <div className="hero-cta">
              <Link href="/products" className="btn btn-primary">
                Free Fitment Test
                <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="btn btn-secondary">
                Explore Services
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-value">5000+</span>
                <span className="stat-label">Students Guided</span>
              </div>
              <div className="stat">
                <span className="stat-value">50+</span>
                <span className="stat-label">Countries Covered</span>
              </div>
              <div className="stat">
                <span className="stat-value">95%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="globe-container">
              <Globe size={200} className="globe-icon" />
              <div className="orbit orbit-1"></div>
              <div className="orbit orbit-2"></div>
              <div className="orbit orbit-3"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose NPathways?</h2>
            <p>We combine technology with expertise to deliver exceptional results</p>
          </div>
          <div className="features-grid grid grid-4">
            <div className="feature-card">
              <div className="feature-icon">
                <Zap size={24} />
              </div>
              <h3>AI-Powered Tools</h3>
              <p>Proprietary assessments that deliver instant, actionable insights</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Users size={24} />
              </div>
              <h3>Expert Counselors</h3>
              <p>1-on-1 guidance from professionals with global experience</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Globe size={24} />
              </div>
              <h3>Global Network</h3>
              <p>Connections with universities and employers worldwide</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Award size={24} />
              </div>
              <h3>Proven Results</h3>
              <p>Track record of successful admissions and career transitions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Products Section */}
      <section className="products-section section">
        <div className="container">
          <div className="section-header">
            <span className="badge">Digital Products</span>
            <h2>Powerful Tools at Your Fingertips</h2>
            <p>Instant access to premium digital resources for your global journey</p>
          </div>
          <div className="grid grid-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="section-cta">
            <Link href="/products" className="btn btn-outline">
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-preview section">
        <div className="container">
          <div className="section-header">
            <span className="badge">Consultancy Services</span>
            <h2>Expert-Led Support Services</h2>
            <p>Personalized guidance from industry professionals</p>
          </div>
          <div className="services-grid grid grid-3">
            {services.map((service) => (
              <div key={service.id} className="service-preview-card card">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.slice(0, 3).map((feature, index) => (
                    <li key={index}>
                      <CheckCircle size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="service-meta">
                  <span className="service-price">Starting ₹{service.startingPrice.toLocaleString()}</span>
                  <span className="service-duration">{service.duration}</span>
                </div>
                <Link href="/services" className="btn btn-secondary">
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Begin Your Global Journey?</h2>
            <p>Take our free career fitment test and discover your path to international success</p>
            <div className="cta-buttons">
              <Link href="/products" className="btn btn-primary">
                Start Free Test
                <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .hero {
          padding: 80px 0 100px;
          overflow: hidden;
        }

        .hero .container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: 100px;
          font-size: 0.85rem;
          color: var(--accent-purple);
          margin-bottom: 24px;
        }

        .hero h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          margin-bottom: 24px;
          line-height: 1.1;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--text-secondary);
          max-width: 520px;
          margin-bottom: 36px;
          line-height: 1.7;
        }

        .hero-cta {
          display: flex;
          gap: 16px;
          margin-bottom: 48px;
        }

        .hero-stats {
          display: flex;
          gap: 40px;
        }

        .stat {
          display: flex;
          flex-direction: column;
        }

        .stat-value {
          font-family: 'Outfit', sans-serif;
          font-size: 2rem;
          font-weight: 700;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .stat-label {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .hero-visual {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .globe-container {
          position: relative;
          width: 400px;
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .globe-container :global(.globe-icon) {
          color: var(--accent-purple);
          opacity: 0.8;
          animation: float 4s ease-in-out infinite;
        }

        .orbit {
          position: absolute;
          border: 1px solid var(--border-subtle);
          border-radius: 50%;
          animation: pulse-glow 3s ease-in-out infinite;
        }

        .orbit-1 {
          width: 280px;
          height: 280px;
        }

        .orbit-2 {
          width: 340px;
          height: 340px;
          animation-delay: 0.5s;
        }

        .orbit-3 {
          width: 400px;
          height: 400px;
          animation-delay: 1s;
        }

        .features-grid {
          margin-top: 20px;
        }

        .feature-card {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 32px;
          text-align: center;
          transition: all var(--transition-normal);
        }

        .feature-card:hover {
          background: var(--bg-card-hover);
          border-color: var(--border-light);
          transform: translateY(-5px);
        }

        .feature-icon {
          width: 56px;
          height: 56px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary-gradient);
          border-radius: var(--radius-md);
          color: white;
        }

        .feature-card h3 {
          font-size: 1.1rem;
          margin-bottom: 10px;
        }

        .feature-card p {
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .products-section {
          background: var(--bg-darker);
        }

        .section-cta {
          text-align: center;
          margin-top: 48px;
        }

        .service-preview-card {
          display: flex;
          flex-direction: column;
        }

        .service-preview-card h3 {
          font-size: 1.25rem;
          margin-bottom: 12px;
        }

        .service-preview-card > p {
          margin-bottom: 20px;
        }

        .service-features {
          list-style: none;
          padding: 0;
          margin: 0 0 24px 0;
          flex: 1;
        }

        .service-features li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 10px;
        }

        .service-features li :global(svg) {
          color: var(--success);
          flex-shrink: 0;
        }

        .service-meta {
          display: flex;
          justify-content: space-between;
          padding: 16px 0;
          border-top: 1px solid var(--border-subtle);
          margin-bottom: 16px;
        }

        .service-price {
          font-weight: 600;
          color: var(--accent-purple);
        }

        .service-duration {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .cta-section {
          padding: 40px 0 100px;
        }

        .cta-box {
          background: var(--primary-gradient);
          border-radius: var(--radius-xl);
          padding: 64px;
          text-align: center;
        }

        .cta-box h2 {
          color: white;
          margin-bottom: 16px;
        }

        .cta-box p {
          color: rgba(255, 255, 255, 0.85);
          font-size: 1.1rem;
          margin-bottom: 32px;
        }

        .cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
        }

        .cta-buttons :global(.btn-primary) {
          background: white;
          color: var(--accent-purple);
        }

        .cta-buttons :global(.btn-primary:hover) {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
        }

        .cta-buttons :global(.btn-secondary) {
          border-color: rgba(255, 255, 255, 0.4);
          color: white;
        }

        .cta-buttons :global(.btn-secondary:hover) {
          background: rgba(255, 255, 255, 0.1);
          border-color: white;
        }

        @media (max-width: 1024px) {
          .hero .container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-subtitle {
            margin: 0 auto 36px;
          }

          .hero-cta {
            justify-content: center;
          }

          .hero-stats {
            justify-content: center;
          }

          .hero-visual {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .hero-cta {
            flex-direction: column;
            align-items: center;
          }

          .hero-stats {
            flex-direction: column;
            gap: 20px;
            align-items: center;
          }

          .cta-box {
            padding: 40px 24px;
          }

          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
}
