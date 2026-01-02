'use client';

import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="legal-page">
      <section className="page-hero">
        <div className="container">
          <h1>Terms & Conditions</h1>
          <p className="last-updated">Last updated: January 2, 2026</p>
        </div>
      </section>

      <section className="legal-content section">
        <div className="container">
          <div className="content-wrapper">
            <div className="legal-section">
              <h2>1. Introduction</h2>
              <p>
                Welcome to NPathways Global. These Terms and Conditions govern your use of our 
                website, digital products, and consultancy services. By accessing or using our 
                services, you agree to be bound by these terms.
              </p>
              <p>
                <strong>NPathways Global</strong> is a brand of <strong>Skillinum Falcon LLP</strong>. 
                All financial, legal, and contractual obligations are held by Skillinum Falcon LLP.
              </p>
            </div>

            <div className="legal-section">
              <h2>2. Services Overview</h2>
              <h3>2.1 Digital Products</h3>
              <p>
                We offer automated digital products including but not limited to:
              </p>
              <ul>
                <li>Global Career Fitment Map - AI-powered career assessment</li>
                <li>Psychometric Profiling - Digital strength assessment tool</li>
                <li>SOP Masterclass Kit - Downloadable templates and guides</li>
                <li>Visa Dossier Kit - Checklists and template packages</li>
              </ul>

              <h3>2.2 Consultancy Services</h3>
              <p>
                We provide human-led consultancy services including:
              </p>
              <ul>
                <li>Global Education Consulting</li>
                <li>Career Guidance (1-on-1 sessions)</li>
                <li>Visa Assistance</li>
              </ul>
            </div>

            <div className="legal-section highlight">
              <h2>3. No Guarantee Disclaimer</h2>
              <p>
                <strong>Important:</strong> Our services are designed to assist and guide you in your 
                educational and career journey. However, we make no guarantees regarding:
              </p>
              <ul>
                <li>University admission outcomes</li>
                <li>Visa approval decisions</li>
                <li>Employment or career placement</li>
                <li>Scholarship awards</li>
              </ul>
              <p>
                Final decisions on admissions, visas, and employment are made by respective 
                institutions and authorities, and are outside our control.
              </p>
            </div>

            <div className="legal-section highlight">
              <h2>4. Digital Products - Non-Refundable Policy</h2>
              <p>
                <strong>All digital products are non-refundable</strong> once the access link or 
                file has been sent to the user. By purchasing a digital product, you acknowledge 
                and agree that:
              </p>
              <ul>
                <li>Upon successful payment, the product will be generated and sent to your registered email</li>
                <li>Once the "Sent" status is triggered in our system, the transaction is considered complete</li>
                <li>No refunds will be processed for delivered digital products</li>
              </ul>
              <p>
                Please review our complete <Link href="/refund-policy">Refund Policy</Link> for 
                detailed information.
              </p>
            </div>

            <div className="legal-section">
              <h2>5. User Responsibilities</h2>
              <p>By using our services, you agree to:</p>
              <ul>
                <li>Provide accurate and truthful information</li>
                <li>Maintain the confidentiality of your account credentials</li>
                <li>Not share or redistribute purchased digital products</li>
                <li>Use our services for lawful purposes only</li>
                <li>Respond to communications within reasonable timeframes</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>6. Intellectual Property</h2>
              <p>
                All content, materials, and digital products provided by NPathways Global are 
                protected by intellectual property laws. You may not reproduce, distribute, or 
                create derivative works without our written consent.
              </p>
            </div>

            <div className="legal-section">
              <h2>7. Payment Terms</h2>
              <p>
                All payments are processed through secure payment gateways (Razorpay/Stripe) and 
                are mapped to Skillinum Falcon LLP bank accounts. Prices are displayed in INR 
                unless otherwise stated.
              </p>
            </div>

            <div className="legal-section">
              <h2>8. Privacy</h2>
              <p>
                Your privacy is important to us. Please review our{' '}
                <Link href="/privacy">Privacy Policy</Link> to understand how we collect, use, 
                and protect your personal information.
              </p>
            </div>

            <div className="legal-section">
              <h2>9. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, NPathways Global and Skillinum Falcon LLP 
                shall not be liable for any indirect, incidental, special, consequential, or 
                punitive damages arising from your use of our services.
              </p>
            </div>

            <div className="legal-section highlight">
              <h2>10. Jurisdiction</h2>
              <p>
                These Terms and Conditions are governed by and construed in accordance with the 
                laws of <strong>India</strong>. Any disputes arising from or relating to these 
                terms shall be subject to the exclusive jurisdiction of the courts in 
                <strong> Mumbai, Maharashtra, India</strong>.
              </p>
            </div>

            <div className="legal-section">
              <h2>11. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Changes will be effective 
                immediately upon posting on this page. Your continued use of our services after 
                any changes constitutes acceptance of the new terms.
              </p>
            </div>

            <div className="legal-section">
              <h2>12. Contact</h2>
              <p>
                For questions about these Terms and Conditions, please contact us at:
              </p>
              <ul>
                <li>Email: <a href="mailto:legal@npathways.com">legal@npathways.com</a></li>
                <li>Or visit our <Link href="/contact">Contact Page</Link></li>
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
