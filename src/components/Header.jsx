'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Menu, X, ShoppingCart, User, Globe } from 'lucide-react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getCartCount, setIsCartOpen } = useCart();
  const cartCount = getCartCount();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' }
  ];

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link href="/" className="logo">
            <Globe className="logo-icon" />
            <span className="logo-text">
              <span className="logo-main">NPathways</span>
              <span className="logo-sub">Global</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="nav-links">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="nav-actions">
            <button 
              className="cart-btn" 
              onClick={() => setIsCartOpen(true)}
              aria-label="Open cart"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            
            <Link href="/portal" className="portal-btn">
              <User size={18} />
              <span>Portal</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="mobile-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link 
              href="/portal" 
              className="mobile-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Student Portal
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(10, 11, 30, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-subtle);
        }

        .nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: var(--header-height);
          gap: 32px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: var(--text-primary);
        }

        .logo :global(.logo-icon) {
          color: var(--accent-purple);
          width: 32px;
          height: 32px;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }

        .logo-main {
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          font-size: 1.25rem;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .logo-sub {
          font-size: 0.7rem;
          font-weight: 500;
          color: var(--text-secondary);
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .nav-link {
          padding: 8px 16px;
          color: var(--text-secondary);
          font-weight: 500;
          font-size: 0.95rem;
          text-decoration: none;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: var(--bg-glass);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cart-btn {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .cart-btn:hover {
          color: var(--text-primary);
          border-color: var(--accent-purple);
        }

        .cart-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          min-width: 20px;
          height: 20px;
          padding: 0 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: 700;
          background: var(--primary-gradient);
          color: white;
          border-radius: 100px;
        }

        .portal-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: var(--primary-gradient);
          color: white;
          font-weight: 600;
          font-size: 0.9rem;
          text-decoration: none;
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
        }

        .portal-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
          color: white;
        }

        .mobile-menu-btn {
          display: none;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }

        .mobile-menu {
          display: none;
          flex-direction: column;
          padding: 16px 0;
          border-top: 1px solid var(--border-subtle);
        }

        .mobile-link {
          padding: 14px 0;
          color: var(--text-secondary);
          font-weight: 500;
          text-decoration: none;
          border-bottom: 1px solid var(--border-subtle);
          transition: color var(--transition-fast);
        }

        .mobile-link:hover {
          color: var(--text-primary);
        }

        @media (max-width: 900px) {
          .nav-links {
            display: none;
          }

          .portal-btn span {
            display: none;
          }

          .portal-btn {
            width: 44px;
            height: 44px;
            padding: 0;
            justify-content: center;
          }

          .mobile-menu-btn {
            display: flex;
          }

          .mobile-menu {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}
