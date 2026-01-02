'use client';

import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { Package, Zap, Download, Shield } from 'lucide-react';

export default function ProductsPage() {
  return (
    <div className="products-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <span className="badge">Digital Products</span>
          <h1>Powerful Tools for Your Journey</h1>
          <p className="hero-desc">
            Instant access to premium digital resources designed to accelerate 
            your global education and career goals.
          </p>
        </div>
      </section>

      {/* Benefits Bar */}
      <section className="benefits-bar">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit">
              <Zap size={20} />
              <span>Instant Delivery</span>
            </div>
            <div className="benefit">
              <Download size={20} />
              <span>Download Anytime</span>
            </div>
            <div className="benefit">
              <Shield size={20} />
              <span>Secure Access</span>
            </div>
            <div className="benefit">
              <Package size={20} />
              <span>Premium Content</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section section">
        <div className="container">
          <div className="grid grid-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section section">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-grid">
            <div className="faq-item card">
              <h3>How do I access my purchased products?</h3>
              <p>
                After purchase, you'll receive an email with access links. You can also 
                access all your products from your Student Portal dashboard.
              </p>
            </div>
            <div className="faq-item card">
              <h3>Are digital products refundable?</h3>
              <p>
                Digital products are non-refundable once the access link has been sent.
                Please review our <a href="/refund-policy">Refund Policy</a> for details.
              </p>
            </div>
            <div className="faq-item card">
              <h3>How long do I have access?</h3>
              <p>
                You get lifetime access to all purchased digital products. Download and 
                save them for future reference.
              </p>
            </div>
            <div className="faq-item card">
              <h3>Can I get help with the products?</h3>
              <p>
                Yes! Contact our support team through the Contact page if you need 
                assistance with any of our products.
              </p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .page-hero {
          padding: 80px 0 60px;
          text-align: center;
          background: var(--bg-darker);
        }

        .page-hero h1 {
          margin: 16px 0;
        }

        .hero-desc {
          max-width: 600px;
          margin: 0 auto;
          font-size: 1.1rem;
        }

        .benefits-bar {
          background: var(--bg-card);
          border-top: 1px solid var(--border-subtle);
          border-bottom: 1px solid var(--border-subtle);
          padding: 20px 0;
        }

        .benefits-grid {
          display: flex;
          justify-content: center;
          gap: 48px;
          flex-wrap: wrap;
        }

        .benefit {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-secondary);
          font-size: 0.9rem;
          font-weight: 500;
        }

        .benefit :global(svg) {
          color: var(--accent-purple);
        }

        .products-section {
          padding-top: 60px;
        }

        .faq-section {
          background: var(--bg-darker);
        }

        .faq-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }

        .faq-item h3 {
          font-size: 1rem;
          margin-bottom: 12px;
        }

        .faq-item p {
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .faq-item a {
          color: var(--accent-purple);
        }

        @media (max-width: 768px) {
          .benefits-grid {
            gap: 24px;
          }
        }
      `}</style>
    </div>
  );
}
