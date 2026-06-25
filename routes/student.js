const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// Register
router.post('/register', async (req, res) => {
  const { name, branch, year, phone, email, password } = req.body;
  if (!name || !branch || !year || !phone || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  const { data, error } = await supabase
    .from('students')
    .insert([{ name, branch, year, phone, email, password }])
    .select();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json({ message: 'Student registered!', student: data[0] });
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .eq('email', email)
    .eq('password', password)
    .single();
  if (error || !data) return res.status(400).json({ error: 'Invalid email or password' });
  res.json({ message: 'Login successful!', student: data });
});

// Get all students
router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('students').select('*');
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

module.exports = router;