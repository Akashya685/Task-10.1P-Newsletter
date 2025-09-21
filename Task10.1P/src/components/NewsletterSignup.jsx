import React, { useState } from 'react';
import '../newsletter.css';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [ok, setOk] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setOk(false);
      setMsg('please enter a valid email.');
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/newsletter/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setOk(true);
        setMsg('Thanks you for subscribing check your inbox for the welcome email.');
        setEmail('');
      }
    } catch {}
  };
  return (
    <section className="newsletter-container">
      <form className="newsletter-form" onSubmit={submit}>
        <label className="newsletter-label">
          <strong>SIGN UP FOR OUR DAILY INSIDER</strong>
        </label>

        <input
          className="newsletter-input"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="newsletter-button" type="submit">
          Subscribe
        </button>
      </form>
      {msg && (
        <p
          className="newsletter-status"
          style={{ color: ok ? 'green' : 'crimson' }}
        >
          {msg}
        </p>
      )}
    </section>
  );
}