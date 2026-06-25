import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex flex-col items-center justify-center text-white">
      <h1 className="text-5xl font-bold mb-4">🎓 CampusFlow</h1>
      <p className="text-xl mb-2">AI × WhatsApp × Google Calendar</p>
      <p className="text-gray-300 mb-8 text-center max-w-md">Never miss a deadline again. Get WhatsApp reminders and automatic Calendar events for every task.</p>
      <div className="flex gap-4">
        <button onClick={() => navigate('/register')} className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold text-lg">Get Started</button>
        <button onClick={() => navigate('/dashboard')} className="bg-purple-500 hover:bg-purple-600 px-8 py-3 rounded-lg font-semibold text-lg">Dashboard</button>
      </div>
      <div className="mt-16 grid grid-cols-3 gap-8 text-center">
        <div className="bg-white bg-opacity-10 p-6 rounded-xl">
          <div className="text-3xl mb-2">📲</div>
          <h3 className="font-semibold">WhatsApp Reminders</h3>
          <p className="text-gray-300 text-sm">Auto reminders 24hrs before deadline</p>
        </div>
        <div className="bg-white bg-opacity-10 p-6 rounded-xl">
          <div className="text-3xl mb-2">📅</div>
          <h3 className="font-semibold">Google Calendar</h3>
          <p className="text-gray-300 text-sm">Events created automatically</p>
        </div>
        <div className="bg-white bg-opacity-10 p-6 rounded-xl">
          <div className="text-3xl mb-2">🤖</div>
          <h3 className="font-semibold">AI Powered</h3>
          <p className="text-gray-300 text-sm">Smart summaries and study plans</p>
        </div>
      </div>
    </div>
  );
}

export default Home;