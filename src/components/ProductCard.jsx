'use client';

import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/data/products';
import { ShoppingCart, Check, Compass, Brain, FileText, FileCheck, GraduationCap, Target, Plane } from 'lucide-react';

const iconMap = {
  compass: Compass,
  brain: Brain,
  fileText: FileText,
  fileCheck: FileCheck,
  graduationCap: GraduationCap,
  target: Target,
  plane: Plane
};

export default function ProductCard({ product, variant = 'default' }) {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(product.id);
  
  const IconComponent = iconMap[product.icon] || Compass;

  const handleAddToCart = () => {
    if (!inCart) {
      addToCart(product);
    }
  };

  return (
    <div className={`product-card ${variant}`}>
      <div className="card-icon">
        <IconComponent size={32} />
      </div>
      
      <div className="card-content">
        <h3>{product.name}</h3>
        <p className="description">{product.description}</p>
        
        <ul className="features">
          {product.features.slice(0, 3).map((feature, index) => (
            <li key={index}>
              <Check size={14} />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="card-footer">
        <div className="price-section">
          <span className="price">{formatPrice(product.price)}</span>
          <span className="delivery">{product.deliveryType}</span>
        </div>
        
        <button 
          className={`add-btn ${inCart ? 'in-cart' : ''}`}
          onClick={handleAddToCart}
          disabled={inCart}
        >
          {inCart ? (
            <>
              <Check size={18} />
              In Cart
            </>
          ) : (
            <>
              <ShoppingCart size={18} />
              Add to Cart
            </>
          )}
        </button>
      </div>

      <style jsx>{`
        .product-card {
          display: flex;
          flex-direction: column;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 28px;
          transition: all var(--transition-normal);
          height: 100%;
        }

        .product-card:hover {
          background: var(--bg-card-hover);
          border-color: var(--border-light);
          transform: translateY(-5px);
          box-shadow: var(--shadow-card);
        }

        .card-icon {
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary-gradient);
          border-radius: var(--radius-md);
          margin-bottom: 20px;
          color: white;
        }

        .card-content {
          flex: 1;
        }

        .card-content h3 {
          font-family: 'Outfit', sans-serif;
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 12px;
          color: var(--text-primary);
        }

        .description {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .features {
          list-style: none;
          padding: 0;
          margin: 0 0 24px 0;
        }

        .features li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 8px;
        }

        .features li :global(svg) {
          color: var(--success);
          flex-shrink: 0;
        }

        .card-footer {
          padding-top: 20px;
          border-top: 1px solid var(--border-subtle);
        }

        .price-section {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .price {
          font-family: 'Outfit', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .delivery {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .add-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 24px;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 0.95rem;
          background: var(--primary-gradient);
          color: white;
          border: none;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-normal);
        }

        .add-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
        }

        .add-btn.in-cart {
          background: var(--success);
          cursor: default;
        }

        .add-btn:disabled {
          opacity: 0.9;
        }
      `}</style>
    </div>
  );
}
