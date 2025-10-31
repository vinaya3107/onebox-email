import React, { useState, useEffect, ChangeEvent } from 'react';
import axios from 'axios';
import './EmailList.css';

interface Email {
  id: string;
  subject: string;
  from: string;
  body: string;
  folder: string;
  category?: string;
}

export const EmailList: React.FC = () => {
  const [emails, setEmails] = useState<Email[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFolder, setSelectedFolder] = useState<string>('INBOX');
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);

  const folders = ['INBOX', 'SENT', 'DRAFTS', 'SPAM'];

  const fetchEmails = async () => {
    setLoading(true);
    try {
      const response = await axios.get<Email[]>('http://localhost:3000/emails/search', {
        params: {
          q: searchQuery || '*',
          folder: selectedFolder,
        },
      });
      setEmails(response.data);
    } catch (error) {
      console.error('Error fetching emails:', error);
      setEmails([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchEmails();
  }, [searchQuery, selectedFolder]);

  const handleSync = async () => {
    try {
      await axios.get('http://localhost:3000/emails/fetch');
      alert('Email sync triggered!');
      fetchEmails();
    } catch (error) {
      alert('Error syncing emails');
    }
  };

  const onSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const onFolderChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedFolder(e.target.value);
  };

  return (
    <div className="email-container">
      <h1>📧 Email Dashboard</h1>

      {/* Sync Button */}
      <button onClick={handleSync} className="sync-btn">
        🔄 Sync Emails from IMAP
      </button>

      {/* Search and Filter */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search emails..."
          value={searchQuery}
          onChange={onSearchChange}
          className="search-input"
        />

        <select
          value={selectedFolder}
          onChange={onFolderChange}
          className="folder-select"
        >
          {folders.map((folder) => (
            <option key={folder} value={folder}>
              {folder}
            </option>
          ))}
        </select>
      </div>

      {/* Email List */}
      <div className="email-list">
        {loading ? (
          <p>Loading emails...</p>
        ) : emails.length === 0 ? (
          <p>No emails found</p>
        ) : (
          emails.map((email) => (
            <div
              key={email.id}
              className={`email-item ${email.category || ''}`}
              onClick={() => setSelectedEmail(email)}
            >
              <div className="email-header">
                <h3>{email.subject}</h3>
                <span className={`category-badge ${email.category || 'unknown'}`}>
                  {email.category || 'Unknown'}
                </span>
              </div>
              <p className="email-from">From: {email.from}</p>
              <p className="email-preview">{email.body.substring(0, 100)}...</p>
            </div>
          ))
        )}
      </div>

      {/* Email Detail Modal */}
      {selectedEmail && (
        <div className="email-detail-overlay" onClick={() => setSelectedEmail(null)}>
          <div className="email-detail" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedEmail(null)} className="close-btn">
              ✕
            </button>
            <h2>{selectedEmail.subject}</h2>
            <p><strong>From:</strong> {selectedEmail.from}</p>
            <p><strong>Folder:</strong> {selectedEmail.folder}</p>
            <p><strong>Category:</strong> <span className={`category-badge ${selectedEmail.category || 'unknown'}`}>{selectedEmail.category || 'Unknown'}</span></p>
            <div className="email-body">{selectedEmail.body}</div>
          </div>
        </div>
      )}
    </div>
  );
};
