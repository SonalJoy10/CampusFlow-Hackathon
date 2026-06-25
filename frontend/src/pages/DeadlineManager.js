import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function DeadlineManager() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ subject: '', deadline: '', hoursPerDay: '' });
  const [plan, setPlan] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleGenerate = async () => {
    if (!form.subject || !form.deadline) return;
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/ai/study-plan', form);
      setPlan(res.data.plan);
    } catch (err) {
      alert('Failed to generate study plan');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => navigate('/dashboard')} className="text-gray-500 mb-4">← Back to Dashboard</button>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">📅 Smart Deadline Manager</h2>
        <p className="text-gray-500 mb-6">Tell us your deadline and AI will create a personalized study schedule for you!</p>
        <div className="bg-white rounded-xl shadow p-6 mb-4">
          <div className="space-y-4">
            <input name="subject" placeholder="Subject (e.g. DBMS, OS, CN)" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500" />
            <input name="deadline" type="date" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500" />
            <input name="hoursPerDay" placeholder="Hours available per day (e.g. 2)" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500" />
            <button onClick={handleGenerate} disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold text-lg">
              {loading ? '🤖 AI is generating your plan...' : '✨ Generate Study Plan'}
            </button>
          </div>
        </div>
        {plan && (
          <div className="bg-white rounded-xl shadow p-6 border-l-4 border-green-500">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📚 Your AI Study Plan</h3>
            <div className="text-gray-700 whitespace-pre-line">{plan}</div>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-blue-700 text-sm">
              💡 Tip: Add each study session as a task to get WhatsApp reminders!
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DeadlineManager;