import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddTask() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', subject: '', deadline: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const student = JSON.parse(localStorage.getItem('student'));
    try {
      await axios.post('http://localhost:5000/api/tasks', {
        ...form,
        student_id: student.id,
        studentName: student.name,
        phone: student.phone
      });
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      alert('Failed to create task');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
        <button onClick={() => navigate('/dashboard')} className="text-gray-500 mb-4">← Back</button>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">➕ Add Deadline</h2>
        <p className="text-gray-500 mb-6">We'll send a WhatsApp reminder and add it to your Calendar automatically!</p>
        {success ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-green-600">Task Created!</h3>
            <p className="text-gray-500">WhatsApp reminder scheduled ✅</p>
            <p className="text-gray-500">Google Calendar event created ✅</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input name="title" placeholder="Task Title (e.g. ER Diagram Assignment)" onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input name="subject" placeholder="Subject (e.g. DBMS)" onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input name="deadline" type="datetime-local" onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-700">
              📲 WhatsApp reminder will be sent 24hrs before deadline<br/>
              📅 Google Calendar event will be created automatically
            </div>
            <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg">
              {loading ? 'Creating...' : 'Create Task & Schedule Reminder →'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AddTask;