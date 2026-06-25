const dotenv = require('dotenv');
dotenv.config({ path: 'C:\\Users\\Sonal\\OneDrive\\Desktop\\CampusFlow- HACKATHON\\.env' });

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/students', require('./routes/student'));
app.use('/api/tasks', require('./routes/task'));
app.use('/api/ai', require('./routes/ai'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'CampusFlow API is running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});