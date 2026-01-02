'use client';

import Link from 'next/link';
import { Globe, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="footer-logo">
              <Globe className="logo-icon" />
              <span className="logo-text">
                <span className="logo-main">NPathways</span>
                <span className="logo-sub">Global</span>
              </span>
            </div>
            <p className="footer-tagline">Empowering Global Ambitions.</p>
            <p className="footer-desc">
              Your trusted partner for global education consulting, career guidance, 
              and visa assistance. We help students and professionals achieve their 
              international aspirations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products">Digital Products</Link></li>
              <li><Link href="/services">Consultancy Services</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/portal">Student Portal</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><Link href="/terms">Terms & Conditions</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/refund-policy">Refund Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h4>Contact</h4>
            <ul className="contact-list">
              <li>
                <Mail size={16} />
                <a href="mailto:hello@npathways.com">hello@npathways.com</a>
              </li>
              <li>
                <Phone size={16} />
                <a href="tel:+911234567890">+91 12345 67890</a>
              </li>
              <li>
                <MapPin size={16} />
                <span>Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} NPathways Global. All rights reserved.
          </p>
          <p className="legal-entity">
            NPathways Global is a brand of <strong>Skillinum Falcon LLP</strong>. 
            All financial, legal, and contractual obligations are held by Skillinum Falcon LLP.
          </p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--bg-darker);
          border-top: 1px solid var(--border-subtle);
          padding: 80px 0 40px;
          margin-top: auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 48px;
        }

        .footer-brand {
          max-width: 300px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .footer-logo :global(.logo-icon) {
          color: var(--accent-purple);
          width: 28px;
          height: 28px;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }

        .logo-main {
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .logo-sub {
          font-size: 0.65rem;
          font-weight: 500;
          color: var(--text-secondary);
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .footer-tagline {
          font-family: 'Outfit', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .footer-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        .footer-section h4 {
          font-family: 'Outfit', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          color: var(--text-primary);
          margin-bottom: 20px;
        }

        .footer-section ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-section li {
          margin-bottom: 12px;
        }

        .footer-section a,
        .footer-section span {
          color: var(--text-muted);
          font-size: 0.9rem;
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .footer-section a:hover {
          color: var(--accent-purple);
        }

        .contact-list li {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .contact-list li :global(svg) {
          color: var(--accent-purple);
          flex-shrink: 0;
        }

        .footer-bottom {
          margin-top: 60px;
          padding-top: 30px;
          border-top: 1px solid var(--border-subtle);
          text-align: center;
        }

        .copyright {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 8px;
        }

        .legal-entity {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .legal-entity strong {
          color: var(--text-secondary);
        }

        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }

          .footer-brand {
            max-width: 100%;
            grid-column: span 2;
          }
        }

        @media (max-width: 600px) {
          .footer {
            padding: 60px 0 30px;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .footer-brand {
            grid-column: span 1;
          }

          .footer-bottom {
            margin-top: 40px;
          }
        }
      `}</style>
    </footer>
  );
}
