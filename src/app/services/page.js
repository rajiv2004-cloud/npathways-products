'use client';

import Link from 'next/link';
import { services, formatServicePrice } from '@/data/services';
import { CheckCircle, ArrowRight, Clock, GraduationCap, Target, Plane } from 'lucide-react';

const iconMap = {
  graduationCap: GraduationCap,
  target: Target,
  plane: Plane
};

export default function ServicesPage() {
  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <span className="badge">Consultancy Services</span>
          <h1>Expert-Led Support Services</h1>
          <p className="hero-desc">
            Work directly with experienced professionals who understand global 
            education and career markets. Personalized guidance every step of the way.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section section">
        <div className="container">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || GraduationCap;
            const isEven = index % 2 === 1;
            
            return (
              <div key={service.id} className={`service-block ${isEven ? 'reverse' : ''}`}>
                <div className="service-visual">
                  <div className="icon-large">
                    <IconComponent size={64} />
                  </div>
                </div>
                <div className="service-content">
                  <h2>{service.name}</h2>
                  <p className="service-desc">{service.longDescription}</p>
                  
                  <div className="service-features">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="feature-item">
                        <CheckCircle size={18} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="service-meta">
                    <div className="meta-item">
                      <span className="meta-label">Starting Price</span>
                      <span className="meta-value price">{formatServicePrice(service.startingPrice)}</span>
                    </div>
                    <div className="meta-item">
                      <Clock size={16} />
                      <span className="meta-value">{service.duration}</span>
                    </div>
                  </div>

                  <Link href="/contact" className="btn btn-primary">
                    Get Started
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Our simple 4-step process to get you started</p>
          </div>
          <div className="process-grid">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Initial Consultation</h3>
              <p>Free 15-minute call to understand your goals and requirements</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Profile Assessment</h3>
              <p>Comprehensive evaluation of your background and aspirations</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Strategy Development</h3>
              <p>Personalized roadmap created by our expert counselors</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Execution Support</h3>
              <p>Hands-on assistance through every stage of your journey</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Get Started?</h2>
            <p>Contact us today for a free consultation</p>
            <Link href="/contact" className="btn btn-primary">
              Schedule Consultation
              <ArrowRight size={18} />
            </Link>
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

        .services-section {
          padding-top: 40px;
        }

        .service-block {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 60px;
          align-items: center;
          padding: 60px 0;
          border-bottom: 1px solid var(--border-subtle);
        }

        .service-block:last-child {
          border-bottom: none;
        }

        .service-block.reverse {
          direction: rtl;
        }

        .service-block.reverse > * {
          direction: ltr;
        }

        .service-visual {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-large {
          width: 180px;
          height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary-gradient);
          border-radius: var(--radius-xl);
          color: white;
          box-shadow: var(--shadow-glow);
        }

        .service-content h2 {
          margin-bottom: 16px;
        }

        .service-desc {
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 24px;
        }

        .service-features {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 28px;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .feature-item :global(svg) {
          color: var(--success);
          flex-shrink: 0;
        }

        .service-meta {
          display: flex;
          gap: 40px;
          margin-bottom: 28px;
          padding: 20px;
          background: var(--bg-card);
          border-radius: var(--radius-md);
        }

        .meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .meta-item:last-child {
          flex-direction: row;
          align-items: center;
          gap: 8px;
        }

        .meta-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .meta-value {
          font-weight: 600;
        }

        .meta-value.price {
          font-size: 1.25rem;
          color: var(--accent-purple);
        }

        .process-section {
          background: var(--bg-darker);
        }

        .process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .process-step {
          text-align: center;
          padding: 32px;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .step-number {
          width: 48px;
          height: 48px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary-gradient);
          border-radius: 50%;
          font-family: 'Outfit', sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
        }

        .process-step h3 {
          font-size: 1rem;
          margin-bottom: 10px;
        }

        .process-step p {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .cta-section {
          padding: 40px 0 100px;
        }

        .cta-box {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: 64px;
          text-align: center;
        }

        .cta-box h2 {
          margin-bottom: 12px;
        }

        .cta-box p {
          margin-bottom: 28px;
          font-size: 1.1rem;
        }

        @media (max-width: 1024px) {
          .service-block {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .service-block.reverse {
            direction: ltr;
          }

          .service-visual {
            order: -1;
          }

          .process-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .service-features {
            grid-template-columns: 1fr;
          }

          .service-meta {
            flex-direction: column;
            gap: 16px;
          }

          .process-grid {
            grid-template-columns: 1fr;
          }

          .cta-box {
            padding: 40px 24px;
          }
        }
      `}</style>
    </div>
  );
}
