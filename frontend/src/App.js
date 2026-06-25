import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import NoticeSummarizer from './pages/NoticeSummarizer';
import DeadlineManager from './pages/DeadlineManager';
import Home from './pages/Home';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-task" element={<AddTask />} />
        <Route path="/notice-summarizer" element={<NoticeSummarizer />} />
        <Route path="/deadline-manager" element={<DeadlineManager />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;