import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Email {
  subject: string;
  from: string;
  to?: string;
  text?: string;
  html?: string;
  folder?: string;
  date?: string;
  account?: string;
}

const App: React.FC = () => {
  const [emails, setEmails] = useState<Email[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchEmails = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:3000/emails', { params: { query } });
      setEmails(res.data);
    } catch (err) {
      alert('Failed to fetch emails. Check backend or Elasticsearch.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEmails(); }, []);
  useEffect(() => {
    const timer = setTimeout(() => fetchEmails(), 500);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>📧 ReachInbox Onebox</h1>
      <input
        type="text"
        placeholder="Search emails..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: '8px', margin: '10px 0', width: '300px' }}
      />
      <button onClick={fetchEmails} style={{ marginLeft: 10, padding: '8px 12px' }}>
        Search
      </button>
      {loading && <p>Loading emails...</p>}
      {!loading && emails.length === 0 && <p>No emails found.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {emails.map((email, idx) => (
          <li
            key={idx}
            style={{
              margin: '10px 0',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '5px',
            }}
          >
            <strong>{email.subject}</strong>
            <br />
            <small>
              From: {email.from} | To: {email.to || '-'} | Date:{' '}
              {email.date ? new Date(email.date).toLocaleString() : '-'} | Folder: {email.folder || '-'}
            </small>
            <div
              style={{ marginTop: '5px' }}
              dangerouslySetInnerHTML={{
                __html: email.html ? email.html.slice(0, 300) : email.text?.slice(0, 300) || '',
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
