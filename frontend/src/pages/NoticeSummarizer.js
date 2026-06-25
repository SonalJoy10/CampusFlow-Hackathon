import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function NoticeSummarizer() {
  const navigate = useNavigate();
  const [notice, setNotice] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (!notice) return;
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/ai/summarize', { text: notice });
      setSummary(res.data.summary);
    } catch (err) {
      alert('AI summarization failed');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => navigate('/dashboard')} className="text-gray-500 mb-4">← Back to Dashboard</button>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">📣 Notice Summarizer</h2>
        <p className="text-gray-500 mb-6">Paste any college notice and AI will give you a 3-bullet summary instantly!</p>
        <div className="bg-white rounded-xl shadow p-6 mb-4">
          <label className="block text-gray-700 font-semibold mb-2">Paste Notice Text</label>
          <textarea
            value={notice}
            onChange={(e) => setNotice(e.target.value)}
            rows={8}
            placeholder="Paste the full notice text here..."
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button onClick={handleSummarize} disabled={loading} className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold text-lg">
            {loading ? '🤖 AI is summarizing...' : '✨ Summarize with AI'}
          </button>
        </div>
        {summary && (
          <div className="bg-white rounded-xl shadow p-6 border-l-4 border-purple-500">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📋 AI Summary</h3>
            <div className="text-gray-700 whitespace-pre-line">{summary}</div>
            <div className="mt-4 p-3 bg-green-50 rounded-lg text-green-700 text-sm">
              ✅ Summary ready to broadcast via WhatsApp!
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default NoticeSummarizer;