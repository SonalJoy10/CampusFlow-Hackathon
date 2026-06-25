import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('student');
    if (!stored) { navigate('/register'); return; }
    const s = JSON.parse(stored);
    setStudent(s);
    axios.get(`http://localhost:5000/api/tasks/${s.id}`)
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));
  }, [navigate]);

  const today = new Date().toDateString();
  const todayTasks = tasks.filter(t => new Date(t.deadline).toDateString() === today);
  const upcomingTasks = tasks.filter(t => new Date(t.deadline) > new Date());

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-900 text-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">🎓 CampusFlow</h1>
        <div className="flex gap-4">
          <button onClick={() => navigate('/add-task')} className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg">+ Add Task</button>
          <button onClick={() => navigate('/notice-summarizer')} className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg">📣 Notice AI</button>
          <button onClick={() => navigate('/deadline-manager')} className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg">📅 Study Plan</button>
          <button onClick={() => { localStorage.removeItem('student'); navigate('/'); }} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg">🚪 Logout</button>
        </div>
      </nav>
      <div className="max-w-5xl mx-auto p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome back, {student?.name}! 👋</h2>
        <p className="text-gray-500 mb-8">{student?.branch} • Year {student?.year}</p>
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-600 text-white p-6 rounded-xl">
            <div className="text-3xl font-bold">{tasks.length}</div>
            <div>Total Tasks</div>
          </div>
          <div className="bg-orange-500 text-white p-6 rounded-xl">
            <div className="text-3xl font-bold">{todayTasks.length}</div>
            <div>Due Today</div>
          </div>
          <div className="bg-green-500 text-white p-6 rounded-xl">
            <div className="text-3xl font-bold">{upcomingTasks.length}</div>
            <div>Upcoming</div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">📋 Your Tasks</h3>
          {tasks.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-5xl mb-4">📭</div>
              <p>No tasks yet! Add your first deadline.</p>
              <button onClick={() => navigate('/add-task')} className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg">Add Task</button>
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map(task => (
                <div key={task.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div>
                    <div className="font-semibold text-gray-800">{task.title}</div>
                    <div className="text-gray-500 text-sm">{task.subject}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-blue-600 font-medium">{new Date(task.deadline).toLocaleDateString()}</div>
                    <div className="text-xs text-green-600">✅ WhatsApp scheduled</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;