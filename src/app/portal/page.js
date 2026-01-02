'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Mail, Lock, User, ArrowRight, Globe } from 'lucide-react';

export default function PortalPage() {
  const router = useRouter();
  const { login, register, isAuthenticated } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Redirect if already authenticated
  if (isAuthenticated()) {
    router.push('/portal/dashboard');
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setIsLoading(false);
          return;
        }
        await register(formData.name, formData.email, formData.password);
      }
      router.push('/portal/dashboard');
    } catch (err) {
      setError('Authentication failed. Please try again.');
    }

    setIsLoading(false);
  };

  return (
    <div className="portal-page">
      <div className="portal-container">
        <div className="portal-branding">
          <div className="brand-content">
            <div className="brand-logo">
              <Globe size={48} />
            </div>
            <h1>Student Portal</h1>
            <p>Access your purchased products, upload documents, and track your journey with NPathways Global.</p>
            <div className="brand-features">
              <div className="feature">
                <span className="feature-icon">📁</span>
                <span>Document Uploads</span>
              </div>
              <div className="feature">
                <span className="feature-icon">📬</span>
                <span>Sent Items History</span>
              </div>
              <div className="feature">
                <span className="feature-icon">📊</span>
                <span>Application Tracking</span>
              </div>
            </div>
          </div>
        </div>

        <div className="portal-form-container">
          <div className="form-tabs">
            <button 
              className={`tab ${isLogin ? 'active' : ''}`}
              onClick={() => { setIsLogin(true); setError(''); }}
            >
              Sign In
            </button>
            <button 
              className={`tab ${!isLogin ? 'active' : ''}`}
              onClick={() => { setIsLogin(false); setError(''); }}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="portal-form">
            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p className="form-subtitle">
              {isLogin 
                ? 'Sign in to access your portal' 
                : 'Register to start your global journey'}
            </p>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <div className="input-wrapper">
                  <User size={18} />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required={!isLogin}
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <Mail size={18} />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <Lock size={18} />
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="input-wrapper">
                  <Lock size={18} />
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required={!isLogin}
                  />
                </div>
              </div>
            )}

            {error && <div className="error-message">{error}</div>}

            <button 
              type="submit" 
              className="btn btn-primary submit-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Please wait...' : (
                <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={18} />
                </>
              )}
            </button>

            {isLogin && (
              <Link href="/contact" className="forgot-link">
                Forgot your password? Contact Support
              </Link>
            )}
          </form>
        </div>
      </div>

      <style jsx>{`
        .portal-page {
          min-height: calc(100vh - var(--header-height));
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 24px;
        }

        .portal-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          max-width: 1000px;
          width: 100%;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          overflow: hidden;
        }

        .portal-branding {
          background: var(--primary-gradient);
          padding: 60px 48px;
          display: flex;
          align-items: center;
        }

        .brand-content {
          color: white;
        }

        .brand-logo {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.2);
          border-radius: var(--radius-lg);
          margin-bottom: 24px;
        }

        .brand-content h1 {
          font-size: 2rem;
          margin-bottom: 16px;
          color: white;
          -webkit-text-fill-color: white;
        }

        .brand-content > p {
          font-size: 1rem;
          opacity: 0.9;
          line-height: 1.6;
          margin-bottom: 32px;
        }

        .brand-features {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.95rem;
        }

        .feature-icon {
          font-size: 1.2rem;
        }

        .portal-form-container {
          padding: 48px;
        }

        .form-tabs {
          display: flex;
          gap: 8px;
          margin-bottom: 32px;
        }

        .tab {
          flex: 1;
          padding: 12px;
          background: transparent;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          color: var(--text-muted);
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .tab:hover {
          border-color: var(--border-light);
          color: var(--text-secondary);
        }

        .tab.active {
          background: var(--primary-gradient);
          border-color: transparent;
          color: white;
        }

        .portal-form h2 {
          font-size: 1.5rem;
          margin-bottom: 8px;
        }

        .form-subtitle {
          color: var(--text-muted);
          margin-bottom: 28px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-wrapper :global(svg) {
          position: absolute;
          left: 16px;
          color: var(--text-muted);
        }

        .input-wrapper input {
          padding-left: 48px;
        }

        .error-message {
          padding: 12px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius-md);
          color: var(--error);
          font-size: 0.9rem;
          margin-bottom: 20px;
        }

        .submit-btn {
          width: 100%;
          margin-top: 8px;
        }

        .forgot-link {
          display: block;
          text-align: center;
          margin-top: 20px;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .forgot-link:hover {
          color: var(--accent-purple);
        }

        @media (max-width: 900px) {
          .portal-container {
            grid-template-columns: 1fr;
          }

          .portal-branding {
            display: none;
          }

          .portal-form-container {
            padding: 32px 24px;
          }
        }
      `}</style>
    </div>
  );
}
