require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/check', async (req, res) => {
  const uid = String(req.body.uid || '').trim();
  if (!/^\\d{5,20}$/.test(uid)) {
    return res.status(400).json({ error: 'সঠিক UID দিন (৫–২০ সংখ্যার)' });
  }

  // Configure your API URL and key in .env. Keep the key on the server.
  if (!process.env.UID_API_URL || !process.env.UID_API_KEY) {
    return res.status(503).json({
      error: 'API এখনো সেটআপ করা হয়নি। .env ফাইলে UID_API_URL ও UID_API_KEY দিন।'
    });
  }

  try {
    // Adjust this request body/header to match your API provider's documentation.
    const response = await fetch(process.env.UID_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.UID_API_KEY}`
      },
      body: JSON.stringify({ uid })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.message || 'API request failed' });
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: 'API server-এর সাথে যোগাযোগ করা যায়নি। API URL পরীক্ষা করুন।' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`TB UID Checker running at http://localhost:${port}`));
