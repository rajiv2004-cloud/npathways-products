'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/data/products';

export default function Cart() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, getCartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />
      <div className="cart-panel">
        <div className="cart-header">
          <h3>
            <ShoppingBag size={20} />
            Your Cart
          </h3>
          <button 
            className="close-btn" 
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={48} />
              <p>Your cart is empty</p>
              <Link 
                href="/products" 
                className="btn btn-primary"
                onClick={() => setIsCartOpen(false)}
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="item-info">
                      <h4>{item.shortName || item.name}</h4>
                      <p className="item-type">Digital Product</p>
                    </div>
                    <div className="item-actions">
                      <span className="item-price">{formatPrice(item.price)}</span>
                      <button 
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total</span>
                  <span className="total-amount">{formatPrice(getCartTotal())}</span>
                </div>
                <Link 
                  href="/checkout" 
                  className="btn btn-primary checkout-btn"
                  onClick={() => setIsCartOpen(false)}
                >
                  Proceed to Checkout
                  <ArrowRight size={18} />
                </Link>
                <p className="cart-note">
                  Digital products are non-refundable once delivered.
                </p>
              </div>
            </>
          )}
        </div>

        <style jsx>{`
          .cart-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(4px);
            z-index: 1100;
          }

          .cart-panel {
            position: fixed;
            top: 0;
            right: 0;
            bottom: 0;
            width: 100%;
            max-width: 420px;
            background: var(--bg-dark);
            border-left: 1px solid var(--border-subtle);
            z-index: 1200;
            display: flex;
            flex-direction: column;
            animation: slideIn 0.3s ease;
          }

          @keyframes slideIn {
            from {
              transform: translateX(100%);
            }
            to {
              transform: translateX(0);
            }
          }

          .cart-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 24px;
            border-bottom: 1px solid var(--border-subtle);
          }

          .cart-header h3 {
            display: flex;
            align-items: center;
            gap: 10px;
            font-family: 'Outfit', sans-serif;
            font-size: 1.25rem;
            font-weight: 600;
          }

          .close-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 36px;
            height: 36px;
            background: var(--bg-glass);
            border: 1px solid var(--border-subtle);
            border-radius: var(--radius-sm);
            color: var(--text-secondary);
            cursor: pointer;
            transition: all var(--transition-fast);
          }

          .close-btn:hover {
            color: var(--text-primary);
            border-color: var(--border-light);
          }

          .cart-content {
            flex: 1;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
          }

          .cart-empty {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 48px 24px;
            text-align: center;
            color: var(--text-muted);
          }

          .cart-empty :global(svg) {
            margin-bottom: 16px;
            opacity: 0.5;
          }

          .cart-empty p {
            margin-bottom: 24px;
            font-size: 1.1rem;
          }

          .cart-items {
            flex: 1;
            padding: 16px 24px;
          }

          .cart-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 16px;
            background: var(--bg-card);
            border: 1px solid var(--border-subtle);
            border-radius: var(--radius-md);
            margin-bottom: 12px;
          }

          .item-info h4 {
            font-size: 0.95rem;
            font-weight: 600;
            margin-bottom: 4px;
          }

          .item-type {
            font-size: 0.8rem;
            color: var(--text-muted);
          }

          .item-actions {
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
            width: 32px;
            height: 32px;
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
            background: rgba(239, 68, 68, 0.1);
          }

          .cart-footer {
            padding: 24px;
            border-top: 1px solid var(--border-subtle);
            background: var(--bg-darker);
          }

          .cart-total {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 20px;
            font-size: 1.1rem;
          }

          .total-amount {
            font-family: 'Outfit', sans-serif;
            font-size: 1.5rem;
            font-weight: 700;
            background: var(--primary-gradient);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .cart-footer :global(.checkout-btn) {
            width: 100%;
            justify-content: center;
          }

          .cart-note {
            margin-top: 16px;
            font-size: 0.75rem;
            color: var(--text-muted);
            text-align: center;
          }
        `}</style>
      </div>
    </>
  );
}
