'use client';

import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="legal-page">
      <section className="page-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p className="last-updated">Last updated: January 2, 2026</p>
        </div>
      </section>

      <section className="legal-content section">
        <div className="container">
          <div className="content-wrapper">
            <div className="legal-section">
              <h2>1. Introduction</h2>
              <p>
                NPathways Global ("we," "us," or "our"), a brand of Skillinum Falcon LLP, is 
                committed to protecting your privacy. This Privacy Policy explains how we collect, 
                use, disclose, and safeguard your information when you use our website and services.
              </p>
            </div>

            <div className="legal-section">
              <h2>2. Information We Collect</h2>
              
              <h3>2.1 Personal Information</h3>
              <p>We may collect personal information that you voluntarily provide, including:</p>
              <ul>
                <li>Name and contact information (email, phone number)</li>
                <li>Academic background and qualifications</li>
                <li>Professional experience and career goals</li>
                <li>Payment and billing information</li>
                <li>Documents uploaded to the Student Portal</li>
              </ul>

              <h3>2.2 Automatically Collected Information</h3>
              <p>When you access our website, we automatically collect:</p>
              <ul>
                <li>Device and browser information</li>
                <li>IP address and location data</li>
                <li>Pages visited and time spent</li>
                <li>Referral sources</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>3. How We Use Your Information</h2>
              <p>We use collected information for:</p>
              <ul>
                <li>Providing and improving our services</li>
                <li>Processing payments and orders</li>
                <li>Sending product deliveries and communications</li>
                <li>Personalizing your experience</li>
                <li>Analyzing usage patterns to improve our website</li>
                <li>Complying with legal obligations</li>
                <li>Preventing fraud and ensuring security</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>4. Information Sharing</h2>
              <p>We may share your information with:</p>
              <ul>
                <li><strong>Service Providers:</strong> Payment processors (Razorpay/Stripe), email services, and analytics tools</li>
                <li><strong>Universities/Institutions:</strong> Only with your explicit consent during application processes</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              </ul>
              <p>We do not sell your personal information to third parties.</p>
            </div>

            <div className="legal-section highlight">
              <h2>5. Data Security</h2>
              <p>
                We implement industry-standard security measures to protect your data:
              </p>
              <ul>
                <li>SSL encryption for all data transmission</li>
                <li>Secure storage for uploaded documents</li>
                <li>Regular security audits and updates</li>
                <li>Access controls and authentication</li>
              </ul>
              <p>
                While we strive to protect your information, no method of transmission over 
                the Internet is 100% secure.
              </p>
            </div>

            <div className="legal-section">
              <h2>6. Cookies and Tracking</h2>
              <p>
                We use cookies and similar technologies to enhance your experience, analyze 
                usage, and deliver personalized content. You can control cookie preferences 
                through your browser settings.
              </p>
            </div>

            <div className="legal-section">
              <h2>7. Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to provide our 
                services and fulfill the purposes described in this policy. Specific retention 
                periods include:
              </p>
              <ul>
                <li>Account data: Duration of account + 3 years</li>
                <li>Transaction records: 7 years (legal requirement)</li>
                <li>Portal documents: Until deletion by user or 45 days of inactivity</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>8. Your Rights</h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access your personal data</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data (subject to legal obligations)</li>
                <li>Opt-out of marketing communications</li>
                <li>Export your data in a portable format</li>
              </ul>
              <p>
                To exercise these rights, contact us at{' '}
                <a href="mailto:privacy@npathways.com">privacy@npathways.com</a>.
              </p>
            </div>

            <div className="legal-section">
              <h2>9. Children's Privacy</h2>
              <p>
                Our services are not directed to children under 16. We do not knowingly collect 
                personal information from children. If you believe we have collected information 
                from a child, please contact us immediately.
              </p>
            </div>

            <div className="legal-section">
              <h2>10. International Transfers</h2>
              <p>
                Your information may be transferred to and processed in countries other than 
                your own. We ensure appropriate safeguards are in place for such transfers.
              </p>
            </div>

            <div className="legal-section">
              <h2>11. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy periodically. Changes will be posted on this 
                page with an updated "Last updated" date. Continued use of our services after 
                changes constitutes acceptance.
              </p>
            </div>

            <div className="legal-section">
              <h2>12. Contact Us</h2>
              <p>For privacy-related inquiries:</p>
              <ul>
                <li>Email: <a href="mailto:privacy@npathways.com">privacy@npathways.com</a></li>
                <li>Entity: Skillinum Falcon LLP</li>
                <li>Visit our <Link href="/contact">Contact Page</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .legal-page {
          padding-bottom: 60px;
        }

        .page-hero {
          padding: 80px 0 40px;
          text-align: center;
          background: var(--bg-darker);
        }

        .page-hero h1 {
          margin-bottom: 12px;
        }

        .last-updated {
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .legal-content {
          padding-top: 40px;
        }

        .content-wrapper {
          max-width: 800px;
          margin: 0 auto;
        }

        .legal-section {
          margin-bottom: 40px;
          padding-bottom: 40px;
          border-bottom: 1px solid var(--border-subtle);
        }

        .legal-section:last-child {
          border-bottom: none;
        }

        .legal-section.highlight {
          padding: 24px;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          margin-left: -24px;
          margin-right: -24px;
        }

        .legal-section h2 {
          font-size: 1.25rem;
          margin-bottom: 16px;
          color: var(--text-primary);
        }

        .legal-section h3 {
          font-size: 1rem;
          margin: 20px 0 12px;
          color: var(--text-secondary);
        }

        .legal-section p {
          margin-bottom: 16px;
          line-height: 1.7;
        }

        .legal-section ul {
          margin: 16px 0;
          padding-left: 24px;
        }

        .legal-section li {
          margin-bottom: 8px;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .legal-section a {
          color: var(--accent-purple);
        }

        .legal-section strong {
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
}
