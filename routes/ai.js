process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const express = require('express');
const router = express.Router();
const Groq = require('groq-sdk');

router.post('/summarize', async (req, res) => {
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const { text } = req.body;
  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [{ role: 'user', content: `Summarize this college notice in exactly 3 bullet points. Be concise and clear:\n\n${text}` }],
      max_tokens: 300
    });
    res.json({ summary: completion.choices[0].message.content });
  } catch (err) {
    console.log('GROQ ERROR:', err.message);
    res.status(500).json({ error: err.message });
  }
});

router.post('/study-plan', async (req, res) => {
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const { subject, deadline, hoursPerDay } = req.body;
  const daysLeft = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [{ role: 'user', content: `Create a detailed day-by-day study plan for a BTech student.\nSubject: ${subject}\nDays until exam/deadline: ${daysLeft} days\nAvailable hours per day: ${hoursPerDay} hours\n\nCreate a realistic study schedule covering all important topics. Format it as Day 1, Day 2, etc.` }],
      max_tokens: 500
    });
    res.json({ plan: completion.choices[0].message.content });
  } catch (err) {
    console.log('GROQ ERROR:', err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;