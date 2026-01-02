'use client';

import Link from 'next/link';

export default function RefundPolicyPage() {
  return (
    <div className="legal-page">
      <section className="page-hero">
        <div className="container">
          <h1>Refund Policy</h1>
          <p className="last-updated">Last updated: January 2, 2026</p>
        </div>
      </section>

      <section className="legal-content section">
        <div className="container">
          <div className="content-wrapper">
            <div className="legal-section intro">
              <p>
                This Refund Policy outlines the terms under which refunds may or may not be 
                provided for products and services purchased from NPathways Global, a brand of 
                Skillinum Falcon LLP. Please read this policy carefully before making a purchase.
              </p>
            </div>

            <div className="legal-section highlight critical">
              <h2>1. Digital Products - Non-Refundable</h2>
              <div className="alert-box">
                <strong>⚠️ Important Notice</strong>
                <p>
                  All digital products are <strong>NON-REFUNDABLE</strong> once the access link 
                  or file has been sent to the user.
                </p>
              </div>
              
              <h3>The "Sent" Logic</h3>
              <p>
                Our system automatically logs the timestamp when any digital product is generated 
                and sent to your registered email address. Once this "Sent" status is triggered 
                in our backend:
              </p>
              <ul>
                <li>The product is considered delivered</li>
                <li>The transaction is deemed complete</li>
                <li>No refunds will be processed under any circumstances</li>
              </ul>

              <h3>Digital Products Covered</h3>
              <ul>
                <li>Global Career Fitment Map</li>
                <li>Psychometric Profiling</li>
                <li>SOP Masterclass Kit</li>
                <li>Visa Dossier Kit</li>
              </ul>

              <h3>Before You Purchase</h3>
              <p>
                We strongly recommend reviewing product descriptions and FAQs before purchasing. 
                If you have any questions, please contact our sales team via the{' '}
                <Link href="/contact">Contact Page</Link> before completing your purchase.
              </p>
            </div>

            <div className="legal-section highlight">
              <h2>2. Consultancy Services - Limited Refunds</h2>
              <p>
                Refunds for consultancy services are handled differently based on the stage 
                of service delivery:
              </p>

              <div className="refund-table">
                <div className="refund-row header">
                  <span>Stage</span>
                  <span>Refund Eligibility</span>
                </div>
                <div className="refund-row">
                  <span>Before Onboarding Call</span>
                  <span className="eligible">Full Refund (minus processing fees)</span>
                </div>
                <div className="refund-row">
                  <span>During Research Phase</span>
                  <span className="partial">Pro-rata Refund (50-75%)</span>
                </div>
                <div className="refund-row">
                  <span>After Strategy Delivery</span>
                  <span className="not-eligible">No Refund</span>
                </div>
                <div className="refund-row">
                  <span>Application Submitted</span>
                  <span className="not-eligible">No Refund</span>
                </div>
              </div>

              <p>
                <strong>Note:</strong> Pro-rata refunds are calculated based on the work completed 
                at the time of cancellation request. This assessment is made by our service team 
                and communicated within 5 business days.
              </p>
            </div>

            <div className="legal-section highlight warning">
              <h2>3. File Abandonment Policy</h2>
              <div className="alert-box warning">
                <strong>45-Day Inactivity Rule</strong>
                <p>
                  Files/cases that remain inactive for <strong>45 or more consecutive days</strong> 
                  without any user response or engagement will be automatically closed.
                </p>
              </div>
              <ul>
                <li>Closed files cannot be reopened</li>
                <li>No refunds are provided for abandoned cases</li>
                <li>Users will receive reminder emails at 30 days and 40 days of inactivity</li>
                <li>To reactivate services, a new purchase/engagement is required</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>4. Exceptions</h2>
              <p>
                In exceptional circumstances, we may consider refund requests for:
              </p>
              <ul>
                <li>Duplicate payments (proof required)</li>
                <li>Technical errors preventing product delivery (verified by our team)</li>
                <li>Unauthorized transactions (subject to investigation)</li>
              </ul>
              <p>
                These cases are reviewed individually and decisions are made at the sole 
                discretion of NPathways Global / Skillinum Falcon LLP.
              </p>
            </div>

            <div className="legal-section">
              <h2>5. Refund Process</h2>
              <p>If you believe you are eligible for a refund:</p>
              <ol>
                <li>Contact our Billing team via the <Link href="/contact">Contact Page</Link></li>
                <li>Select "Billing" as the query category</li>
                <li>Provide your order ID and reason for refund request</li>
                <li>Allow 5-7 business days for review</li>
                <li>If approved, refunds will be processed within 10-14 business days</li>
              </ol>
              <p>
                Refunds are processed to the original payment method. Processing times may vary 
                based on your bank or payment provider.
              </p>
            </div>

            <div className="legal-section">
              <h2>6. Contact for Billing Issues</h2>
              <p>
                All billing inquiries are handled by the accounts team of Skillinum Falcon LLP:
              </p>
              <ul>
                <li>Email: <a href="mailto:billing@npathways.com">billing@npathways.com</a></li>
                <li>Use the <Link href="/contact">Contact Page</Link> and select "Billing"</li>
              </ul>
              <p>
                Please include your order ID and registered email in all communications for 
                faster resolution.
              </p>
            </div>

            <div className="legal-section">
              <h2>7. Agreement</h2>
              <p>
                By completing a purchase on NPathways Global, you acknowledge that you have read, 
                understood, and agree to this Refund Policy. A mandatory checkbox confirming your 
                acceptance of this policy is required at checkout.
              </p>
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

        .legal-section.intro {
          padding-top: 0;
        }

        .legal-section.intro p {
          font-size: 1.1rem;
        }

        .legal-section.highlight {
          padding: 24px;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          margin-left: -24px;
          margin-right: -24px;
        }

        .legal-section.critical {
          border-color: rgba(239, 68, 68, 0.3);
          background: rgba(239, 68, 68, 0.05);
        }

        .legal-section.warning {
          border-color: rgba(245, 158, 11, 0.3);
          background: rgba(245, 158, 11, 0.05);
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

        .legal-section ul,
        .legal-section ol {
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

        .alert-box {
          padding: 16px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius-md);
          margin-bottom: 20px;
        }

        .alert-box.warning {
          background: rgba(245, 158, 11, 0.1);
          border-color: rgba(245, 158, 11, 0.3);
        }

        .alert-box strong {
          display: block;
          margin-bottom: 8px;
          color: var(--error);
        }

        .alert-box.warning strong {
          color: var(--warning);
        }

        .alert-box p {
          margin: 0;
        }

        .refund-table {
          margin: 20px 0;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          overflow: hidden;
        }

        .refund-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          padding: 14px 16px;
          border-bottom: 1px solid var(--border-subtle);
        }

        .refund-row:last-child {
          border-bottom: none;
        }

        .refund-row.header {
          background: var(--bg-glass);
          font-weight: 600;
          color: var(--text-primary);
        }

        .refund-row span:first-child {
          color: var(--text-secondary);
        }

        .eligible {
          color: var(--success) !important;
          font-weight: 500;
        }

        .partial {
          color: var(--warning) !important;
          font-weight: 500;
        }

        .not-eligible {
          color: var(--error) !important;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}
