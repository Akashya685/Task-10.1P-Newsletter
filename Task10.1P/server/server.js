const express = require('express');
const sgMail = require('@sendgrid/mail');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

app.use(cors({ origin: ['http://localhost:3000'], methods: ['POST','GET'] }));
app.use(express.json());

app.post('/api/newsletter/subscribe', async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ ok: false, error: 'wrong email' });
    }

    await sgMail.send({
      to: email,
      from: process.env.FROM_EMAIL,  
      subject: 'Welcome to DEV@Deakin!',
      text: 'Thanks for subscribing to DEV@Deakin.',
      html: '<strong>Thank!!!!!!! you for subscribing to DEV@Deakin</strong>',
    });

    console.log('Email sent to:', email);
    return res.json({ ok: true, message: 'Email sent' });
  } catch (err) {
    console.error('sendGrid error:', err?.response?.body || err);
    const detail = err?.response?.body?.errors?.[0]?.message || err?.message || 'it failed to send email';
    return res.status(500).json({ ok: false, error: detail });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
