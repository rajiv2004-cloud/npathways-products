'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/data/products';
import { ShoppingBag, Trash2, Shield, Lock, CheckCircle, AlertCircle } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, removeFromCart, getCartTotal, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    agreeTerms: false,
    agreeRefund: false
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.agreeTerms || !formData.agreeRefund) {
      setError('You must agree to both the Terms & Conditions and Refund Policy to proceed.');
      return;
    }

    if (cart.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // In production, this would:
    // 1. Call payment gateway (Razorpay/Stripe)
    // 2. Create order in database
    // 3. Log timestamp for "Sent" status
    // 4. Trigger automated email

    console.log('Order processed:', {
      customer: formData,
      items: cart,
      total: getCartTotal(),
      timestamp: new Date().toISOString()
    });

    setIsProcessing(false);
    setIsComplete(true);
    clearCart();
  };

  if (isComplete) {
    return (
      <div className="checkout-page">
        <section className="success-section">
          <div className="container">
            <div className="success-box">
              <div className="success-icon">
                <CheckCircle size={64} />
              </div>
              <h2>Order Completed!</h2>
              <p>
                Thank you for your purchase. Your digital products have been sent 
                to <strong>{formData.email}</strong>.
              </p>
              <div className="legal-notice">
                <AlertCircle size={18} />
                <span>
                  As per our policy, digital products are now considered delivered 
                  and are non-refundable.
                </span>
              </div>
              <div className="success-actions">
                <Link href="/portal" className="btn btn-primary">
                  Go to Portal
                </Link>
                <Link href="/products" className="btn btn-secondary">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </section>

        <style jsx>{`
          .success-section {
            min-height: 70vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 80px 0;
          }

          .success-box {
            text-align: center;
            max-width: 500px;
            padding: 48px;
            background: var(--bg-card);
            border: 1px solid var(--border-subtle);
            border-radius: var(--radius-xl);
          }

          .success-icon {
            width: 100px;
            height: 100px;
            margin: 0 auto 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            border-radius: 50%;
            color: white;
          }

          .success-box h2 {
            margin-bottom: 16px;
          }

          .success-box > p {
            margin-bottom: 24px;
          }

          .legal-notice {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            padding: 16px;
            background: rgba(245, 158, 11, 0.1);
            border: 1px solid rgba(245, 158, 11, 0.3);
            border-radius: var(--radius-md);
            margin-bottom: 28px;
            text-align: left;
            font-size: 0.9rem;
            color: var(--warning);
          }

          .success-actions {
            display: flex;
            gap: 12px;
            justify-content: center;
          }
        `}</style>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <section className="empty-section">
          <div className="container">
            <div className="empty-box">
              <ShoppingBag size={64} />
              <h2>Your Cart is Empty</h2>
              <p>Add some products to your cart before checkout.</p>
              <Link href="/products" className="btn btn-primary">
                Browse Products
              </Link>
            </div>
          </div>
        </section>

        <style jsx>{`
          .empty-section {
            min-height: 70vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 80px 0;
          }

          .empty-box {
            text-align: center;
            padding: 48px;
            color: var(--text-muted);
          }

          .empty-box :global(svg) {
            margin-bottom: 20px;
            opacity: 0.5;
          }

          .empty-box h2 {
            color: var(--text-primary);
            margin-bottom: 12px;
          }

          .empty-box p {
            margin-bottom: 28px;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <section className="page-hero">
        <div className="container">
          <h1>Checkout</h1>
          <p className="hero-desc">Complete your purchase securely</p>
        </div>
      </section>

      <section className="checkout-section section">
        <div className="container">
          <form onSubmit={handleSubmit} className="checkout-grid">
            {/* Customer Details */}
            <div className="checkout-form">
              <div className="form-section">
                <h3>Customer Details</h3>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Products will be sent to this email"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div className="form-section consent-section">
                <h3>Terms & Consent</h3>
                <p className="consent-note">
                  You must agree to the following before completing your purchase:
                </p>

                <label className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    required
                  />
                  <span>
                    I have read and agree to the{' '}
                    <Link href="/terms" target="_blank">Terms & Conditions</Link>
                  </span>
                </label>

                <label className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    name="agreeRefund"
                    checked={formData.agreeRefund}
                    onChange={handleChange}
                    required
                  />
                  <span>
                    I understand and agree to the{' '}
                    <Link href="/refund-policy" target="_blank">Refund Policy</Link>, 
                    including that digital products are <strong>non-refundable</strong> once delivered
                  </span>
                </label>

                {error && (
                  <div className="error-message">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}
              </div>

              <div className="security-badge">
                <Shield size={18} />
                <span>Secure checkout powered by Razorpay/Stripe</span>
              </div>
            </div>

            {/* Order Summary */}
            <div className="order-summary">
              <h3>Order Summary</h3>
              
              <div className="order-items">
                {cart.map((item) => (
                  <div key={item.id} className="order-item">
                    <div className="item-info">
                      <span className="item-name">{item.shortName || item.name}</span>
                      <span className="item-type">Digital Product</span>
                    </div>
                    <div className="item-price-action">
                      <span className="item-price">{formatPrice(item.price)}</span>
                      <button 
                        type="button"
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-totals">
                <div className="total-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(getCartTotal())}</span>
                </div>
                <div className="total-row">
                  <span>Processing Fee</span>
                  <span>₹0</span>
                </div>
                <div className="total-row grand-total">
                  <span>Total</span>
                  <span>{formatPrice(getCartTotal())}</span>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary pay-btn"
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Lock size={18} />
                    Pay {formatPrice(getCartTotal())}
                  </>
                )}
              </button>

              <p className="payment-note">
                By clicking Pay, you confirm your agreement to our terms and authorize 
                the charge to your payment method.
              </p>
            </div>
          </form>
        </div>
      </section>

      <style jsx>{`
        .page-hero {
          padding: 80px 0 40px;
          text-align: center;
        }

        .page-hero h1 {
          margin-bottom: 12px;
        }

        .hero-desc {
          color: var(--text-secondary);
        }

        .checkout-section {
          padding-top: 20px;
        }

        .checkout-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 48px;
          align-items: start;
        }

        .checkout-form {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .form-section {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 32px;
        }

        .form-section h3 {
          font-size: 1.1rem;
          margin-bottom: 24px;
          color: var(--text-primary);
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group:last-child {
          margin-bottom: 0;
        }

        .consent-section .consent-note {
          margin-bottom: 20px;
          font-size: 0.9rem;
        }

        .consent-section :global(.checkbox-wrapper) {
          margin-bottom: 16px;
          padding: 16px;
          background: var(--bg-glass);
          border-radius: var(--radius-md);
        }

        .consent-section :global(.checkbox-wrapper) span {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .consent-section :global(.checkbox-wrapper) a {
          color: var(--accent-purple);
        }

        .error-message {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius-md);
          color: var(--error);
          font-size: 0.9rem;
          margin-top: 16px;
        }

        .security-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px;
          background: var(--bg-glass);
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .security-badge :global(svg) {
          color: var(--success);
        }

        .order-summary {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 32px;
          position: sticky;
          top: calc(var(--header-height) + 24px);
        }

        .order-summary h3 {
          font-size: 1.1rem;
          margin-bottom: 24px;
          color: var(--text-primary);
        }

        .order-items {
          margin-bottom: 24px;
        }

        .order-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 0;
          border-bottom: 1px solid var(--border-subtle);
        }

        .order-item:last-child {
          border-bottom: none;
        }

        .item-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .item-name {
          font-weight: 500;
          color: var(--text-primary);
        }

        .item-type {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .item-price-action {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .item-price {
          font-weight: 600;
          color: var(--accent-purple);
        }

        .remove-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          background: transparent;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-sm);
          color: var(--text-muted);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .remove-btn:hover {
          color: var(--error);
          border-color: var(--error);
        }

        .order-totals {
          padding-top: 20px;
          border-top: 1px solid var(--border-subtle);
          margin-bottom: 24px;
        }

        .total-row {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .grand-total {
          padding-top: 16px;
          margin-top: 8px;
          border-top: 1px solid var(--border-subtle);
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .grand-total span:last-child {
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .pay-btn {
          width: 100%;
          padding: 16px;
          font-size: 1rem;
        }

        .pay-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .payment-note {
          margin-top: 16px;
          font-size: 0.75rem;
          color: var(--text-muted);
          text-align: center;
          line-height: 1.5;
        }

        @media (max-width: 1024px) {
          .checkout-grid {
            grid-template-columns: 1fr;
          }

          .order-summary {
            position: static;
            order: -1;
          }
        }
      `}</style>
    </div>
  );
}
