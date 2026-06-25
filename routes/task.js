const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const axios = require('axios');

// Create a new task
router.post('/', async (req, res) => {
  const { student_id, title, subject, deadline, phone, studentName } = req.body;

  if (!student_id || !title || !subject || !deadline) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  // Save task to Supabase
  const { data, error } = await supabase
    .from('tasks')
    .insert([{ student_id, title, subject, deadline }])
    .select();

  if (error) return res.status(400).json({ error: error.message });

  // Trigger n8n workflow
  try {
    await axios.post(process.env.N8N_WEBHOOK_URL, {
      studentName,
      phone,
      subject,
      taskTitle: title,
      deadline
    });
  } catch (n8nError) {
    console.log('n8n trigger failed:', n8nError.message);
  }

  res.status(201).json({ message: 'Task created!', task: data[0] });
});

// Get all tasks for a student
router.get('/:student_id', async (req, res) => {
  const { student_id } = req.params;

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('student_id', student_id)
    .order('deadline', { ascending: true });

  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
});

module.exports = router;