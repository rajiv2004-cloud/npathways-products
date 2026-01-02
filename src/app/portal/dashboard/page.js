'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { 
  User, LogOut, Upload, FileText, Clock, Package, 
  CheckCircle, AlertCircle, ExternalLink 
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('sent');

  // Mock data for demonstration
  const sentItems = [
    {
      id: 1,
      name: 'Global Career Fitment Map',
      sentAt: '2026-01-02T10:30:00',
      status: 'delivered',
      accessLink: '#'
    },
    {
      id: 2,
      name: 'Psychometric Profiling Report',
      sentAt: '2026-01-01T15:45:00',
      status: 'delivered',
      accessLink: '#'
    }
  ];

  const uploadedDocs = [
    { id: 1, name: 'passport_scan.pdf', uploadedAt: '2026-01-02T09:00:00', size: '2.4 MB' },
    { id: 2, name: 'academic_transcript.pdf', uploadedAt: '2025-12-28T14:20:00', size: '1.8 MB' }
  ];

  // Handle authentication
  if (isLoading) {
    return (
      <div className="loading-page">
        <div className="loader"></div>
        <p>Loading...</p>
        <style jsx>{`
          .loading-page {
            min-height: 60vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 16px;
          }
          .loader {
            width: 40px;
            height: 40px;
            border: 3px solid var(--border-subtle);
            border-top-color: var(--accent-purple);
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!user) {
    router.push('/portal');
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  return (
    <div className="dashboard-page">
      {/* Dashboard Header */}
      <section className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <div className="user-info">
              <div className="avatar">
                <User size={24} />
              </div>
              <div className="user-details">
                <h1>Welcome, {user.name}!</h1>
                <p>{user.email}</p>
              </div>
            </div>
            <button className="btn btn-secondary logout-btn" onClick={handleLogout}>
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="dashboard-content section">
        <div className="container">
          <div className="dashboard-grid">
            {/* Sidebar */}
            <div className="dashboard-sidebar">
              <nav className="sidebar-nav">
                <button 
                  className={`nav-item ${activeTab === 'sent' ? 'active' : ''}`}
                  onClick={() => setActiveTab('sent')}
                >
                  <Package size={18} />
                  Sent Items
                </button>
                <button 
                  className={`nav-item ${activeTab === 'documents' ? 'active' : ''}`}
                  onClick={() => setActiveTab('documents')}
                >
                  <FileText size={18} />
                  Documents
                </button>
                <button 
                  className={`nav-item ${activeTab === 'upload' ? 'active' : ''}`}
                  onClick={() => setActiveTab('upload')}
                >
                  <Upload size={18} />
                  Upload
                </button>
              </nav>

              <div className="sidebar-card">
                <h4>Need Help?</h4>
                <p>Contact our support team for assistance with your products or applications.</p>
                <Link href="/contact" className="btn btn-secondary">
                  Contact Support
                </Link>
              </div>
            </div>

            {/* Main Content */}
            <div className="dashboard-main">
              {activeTab === 'sent' && (
                <div className="tab-content">
                  <div className="content-header">
                    <h2>Sent Items</h2>
                    <p>History of all products sent to your account</p>
                  </div>

                  {sentItems.length > 0 ? (
                    <div className="items-list">
                      {sentItems.map((item) => (
                        <div key={item.id} className="sent-item card">
                          <div className="item-icon">
                            <Package size={24} />
                          </div>
                          <div className="item-details">
                            <h4>{item.name}</h4>
                            <div className="item-meta">
                              <span className="meta-item">
                                <Clock size={14} />
                                {formatDate(item.sentAt)}
                              </span>
                              <span className="status delivered">
                                <CheckCircle size={14} />
                                Delivered
                              </span>
                            </div>
                          </div>
                          <a href={item.accessLink} className="btn btn-secondary access-btn">
                            Access
                            <ExternalLink size={14} />
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state card">
                      <Package size={48} />
                      <h3>No Sent Items Yet</h3>
                      <p>Purchase products to see them here once delivered.</p>
                      <Link href="/products" className="btn btn-primary">
                        Browse Products
                      </Link>
                    </div>
                  )}

                  <div className="info-notice">
                    <AlertCircle size={16} />
                    <span>
                      All items shown are non-refundable as per our{' '}
                      <Link href="/refund-policy">Refund Policy</Link>.
                    </span>
                  </div>
                </div>
              )}

              {activeTab === 'documents' && (
                <div className="tab-content">
                  <div className="content-header">
                    <h2>My Documents</h2>
                    <p>Documents uploaded to your secure vault</p>
                  </div>

                  {uploadedDocs.length > 0 ? (
                    <div className="items-list">
                      {uploadedDocs.map((doc) => (
                        <div key={doc.id} className="doc-item card">
                          <div className="item-icon">
                            <FileText size={24} />
                          </div>
                          <div className="item-details">
                            <h4>{doc.name}</h4>
                            <div className="item-meta">
                              <span className="meta-item">
                                <Clock size={14} />
                                {formatDate(doc.uploadedAt)}
                              </span>
                              <span className="meta-item">{doc.size}</span>
                            </div>
                          </div>
                          <button className="btn btn-secondary access-btn">
                            Download
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state card">
                      <FileText size={48} />
                      <h3>No Documents</h3>
                      <p>Upload documents to your secure vault.</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'upload' && (
                <div className="tab-content">
                  <div className="content-header">
                    <h2>Upload Documents</h2>
                    <p>Securely upload documents for your applications</p>
                  </div>

                  <div className="upload-area card">
                    <div className="upload-zone">
                      <Upload size={48} />
                      <h3>Drag & Drop Files</h3>
                      <p>or click to browse</p>
                      <input type="file" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" />
                    </div>
                    <div className="upload-info">
                      <p>Accepted formats: PDF, DOC, DOCX, JPG, PNG</p>
                      <p>Maximum file size: 10MB</p>
                    </div>
                  </div>

                  <div className="security-notice card">
                    <h4>🔒 SSL Encrypted</h4>
                    <p>
                      All your documents are encrypted during upload and storage. 
                      Your files are securely stored and only accessible by you and 
                      authorized NPathways staff.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .dashboard-header {
          background: var(--bg-darker);
          padding: 40px 0;
          border-bottom: 1px solid var(--border-subtle);
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .avatar {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary-gradient);
          border-radius: 50%;
          color: white;
        }

        .user-details h1 {
          font-size: 1.5rem;
          margin-bottom: 4px;
        }

        .user-details p {
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .dashboard-content {
          padding-top: 40px;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 32px;
          align-items: start;
        }

        .dashboard-sidebar {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          background: transparent;
          border: 1px solid transparent;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .nav-item:hover {
          background: var(--bg-glass);
          color: var(--text-primary);
        }

        .nav-item.active {
          background: var(--bg-card);
          border-color: var(--accent-purple);
          color: var(--accent-purple);
        }

        .sidebar-card {
          padding: 24px;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .sidebar-card h4 {
          font-size: 0.95rem;
          margin-bottom: 8px;
        }

        .sidebar-card p {
          font-size: 0.85rem;
          margin-bottom: 16px;
        }

        .content-header {
          margin-bottom: 32px;
        }

        .content-header h2 {
          font-size: 1.5rem;
          margin-bottom: 8px;
        }

        .content-header p {
          color: var(--text-muted);
        }

        .items-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .sent-item,
        .doc-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
        }

        .item-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-glass);
          border-radius: var(--radius-md);
          color: var(--accent-purple);
        }

        .item-details {
          flex: 1;
        }

        .item-details h4 {
          font-size: 1rem;
          margin-bottom: 6px;
        }

        .item-meta {
          display: flex;
          gap: 16px;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .status {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .status.delivered {
          color: var(--success);
        }

        .access-btn {
          padding: 10px 16px;
          font-size: 0.85rem;
        }

        .empty-state {
          text-align: center;
          padding: 60px 40px;
          color: var(--text-muted);
        }

        .empty-state :global(svg) {
          margin-bottom: 16px;
          opacity: 0.5;
        }

        .empty-state h3 {
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .empty-state p {
          margin-bottom: 24px;
        }

        .info-notice {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 24px;
          padding: 14px;
          background: var(--bg-glass);
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .info-notice a {
          color: var(--accent-purple);
        }

        .upload-area {
          padding: 40px;
        }

        .upload-zone {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px;
          border: 2px dashed var(--border-light);
          border-radius: var(--radius-lg);
          text-align: center;
          color: var(--text-muted);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .upload-zone:hover {
          border-color: var(--accent-purple);
          background: rgba(102, 126, 234, 0.05);
        }

        .upload-zone :global(svg) {
          margin-bottom: 16px;
          color: var(--accent-purple);
        }

        .upload-zone h3 {
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .upload-zone input {
          position: absolute;
          inset: 0;
          opacity: 0;
          cursor: pointer;
        }

        .upload-info {
          margin-top: 16px;
          text-align: center;
        }

        .upload-info p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .security-notice {
          margin-top: 24px;
          padding: 24px;
          background: rgba(16, 185, 129, 0.05);
          border-color: rgba(16, 185, 129, 0.2);
        }

        .security-notice h4 {
          margin-bottom: 8px;
        }

        .security-notice p {
          font-size: 0.9rem;
        }

        @media (max-width: 900px) {
          .header-content {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }

          .user-info {
            flex-direction: column;
          }

          .dashboard-grid {
            grid-template-columns: 1fr;
          }

          .sidebar-nav {
            flex-direction: row;
            overflow-x: auto;
          }

          .nav-item {
            white-space: nowrap;
          }

          .sent-item,
          .doc-item {
            flex-direction: column;
            text-align: center;
          }

          .item-meta {
            justify-content: center;
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}
