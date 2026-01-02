'use client';

import { useState } from 'react';
import { Send, Mail, MessageSquare, CreditCard, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    { value: 'sales', label: 'Sales - Pre-purchase questions', icon: MessageSquare },
    { value: 'tech', label: 'Tech Support - Link not received/opening issues', icon: Mail },
    { value: 'billing', label: 'Billing - Payment & refund inquiries', icon: CreditCard }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In production, this would call /api/contact
    console.log('Contact form submitted:', formData);
    
    setIsLoading(false);
    setIsSubmitted(true);
  };

  const getRoutingMessage = () => {
    switch (formData.category) {
      case 'sales':
        return 'Your query will be routed to our Sales team. We typically respond within 24 hours.';
      case 'tech':
        return 'Your query will be routed to our Tech Support team. We prioritize these issues and respond within 4 hours.';
      case 'billing':
        return 'Your query will be routed to the Skillinum Falcon LLP accounts team. Billing inquiries are processed within 48-72 hours.';
      default:
        return '';
    }
  };

  if (isSubmitted) {
    return (
      <div className="contact-page">
        <section className="success-section">
          <div className="container">
            <div className="success-box">
              <div className="success-icon">
                <CheckCircle size={64} />
              </div>
              <h2>Message Sent Successfully!</h2>
              <p>
                Thank you for reaching out. We've received your message and will 
                get back to you as soon as possible.
              </p>
              <div className="routing-info">
                <strong>Routing:</strong>
                <span>
                  {formData.category === 'billing' 
                    ? 'Skillinum Falcon LLP Accounts Team' 
                    : formData.category === 'tech' 
                    ? 'Technical Support Team' 
                    : 'Sales Team'}
                </span>
              </div>
              <button 
                className="btn btn-primary"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', category: '', subject: '', message: '' });
                }}
              >
                Send Another Message
              </button>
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

          .routing-info {
            display: flex;
            flex-direction: column;
            gap: 4px;
            padding: 16px;
            background: var(--bg-glass);
            border-radius: var(--radius-md);
            margin-bottom: 28px;
          }

          .routing-info strong {
            font-size: 0.8rem;
            color: var(--text-muted);
            text-transform: uppercase;
          }

          .routing-info span {
            font-weight: 500;
            color: var(--accent-purple);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Get in Touch</h1>
          <p className="hero-desc">
            Have questions? We're here to help. Choose a category below and 
            we'll route your query to the right team.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-section section">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <div className="form-container">
              <form onSubmit={handleSubmit}>
                <div className="form-row">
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
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Query Category *</label>
                  <div className="category-options">
                    {categories.map((cat) => {
                      const Icon = cat.icon;
                      return (
                        <label 
                          key={cat.value} 
                          className={`category-option ${formData.category === cat.value ? 'selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name="category"
                            value={cat.value}
                            checked={formData.category === cat.value}
                            onChange={handleChange}
                            required
                          />
                          <Icon size={20} />
                          <span>{cat.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  {formData.category && (
                    <p className="routing-hint">{getRoutingMessage()}</p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Brief subject of your query"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your query in detail..."
                    rows={5}
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary submit-btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Info Panel */}
            <div className="info-panel">
              <div className="info-card card">
                <h3>Contact Information</h3>
                <div className="info-item">
                  <strong>Email</strong>
                  <a href="mailto:hello@npathways.com">hello@npathways.com</a>
                </div>
                <div className="info-item">
                  <strong>Phone</strong>
                  <a href="tel:+911234567890">+91 12345 67890</a>
                </div>
                <div className="info-item">
                  <strong>Business Hours</strong>
                  <span>Mon - Fri: 10:00 AM - 7:00 PM IST</span>
                </div>
              </div>

              <div className="info-card card">
                <h3>Billing Inquiries</h3>
                <p>
                  All billing and payment inquiries are handled by our parent company:
                </p>
                <div className="company-info">
                  <strong>Skillinum Falcon LLP</strong>
                  <span>Accounts Department</span>
                </div>
              </div>

              <div className="info-card card">
                <h3>Response Times</h3>
                <ul>
                  <li><strong>Sales:</strong> Within 24 hours</li>
                  <li><strong>Tech Support:</strong> Within 4 hours</li>
                  <li><strong>Billing:</strong> 48-72 hours</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .page-hero {
          padding: 80px 0 40px;
          text-align: center;
        }

        .page-hero h1 {
          margin-bottom: 16px;
        }

        .hero-desc {
          max-width: 600px;
          margin: 0 auto;
          font-size: 1.1rem;
        }

        .contact-section {
          padding-top: 40px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 48px;
          align-items: start;
        }

        .form-container {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: 40px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          margin-bottom: 24px;
        }

        .category-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .category-option {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .category-option:hover {
          border-color: var(--border-light);
        }

        .category-option.selected {
          border-color: var(--accent-purple);
          background: rgba(102, 126, 234, 0.1);
        }

        .category-option input {
          display: none;
        }

        .category-option :global(svg) {
          color: var(--accent-purple);
        }

        .category-option span {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .routing-hint {
          margin-top: 12px;
          padding: 12px;
          background: var(--bg-glass);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          color: var(--accent-purple);
        }

        .submit-btn {
          width: 100%;
          margin-top: 8px;
        }

        .info-panel {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .info-card h3 {
          font-size: 1rem;
          margin-bottom: 16px;
          color: var(--text-primary);
        }

        .info-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 16px;
        }

        .info-item strong {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .info-item a,
        .info-item span {
          color: var(--text-secondary);
        }

        .company-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 16px;
          background: var(--bg-glass);
          border-radius: var(--radius-sm);
          margin-top: 12px;
        }

        .company-info strong {
          color: var(--accent-purple);
        }

        .company-info span {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .info-card ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .info-card li {
          padding: 8px 0;
          border-bottom: 1px solid var(--border-subtle);
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .info-card li:last-child {
          border-bottom: none;
        }

        .info-card li strong {
          color: var(--text-primary);
        }

        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }

          .info-panel {
            order: -1;
            flex-direction: row;
            flex-wrap: wrap;
          }

          .info-card {
            flex: 1;
            min-width: 250px;
          }
        }

        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
          }

          .form-container {
            padding: 24px;
          }

          .info-panel {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}
