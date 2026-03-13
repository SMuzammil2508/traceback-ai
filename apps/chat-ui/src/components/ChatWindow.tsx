'use client';
import { useState } from 'react';
import { sendMessage } from '@/lib/api';

export default function ChatWindow({ userId }: { userId: string }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const response = await sendMessage(userMsg, userId);
      setMessages(prev => [...prev, { role: 'assistant', content: response.message || response.text }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Connection error communicating with the backend.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
        {messages.length === 0 && (
          <div className="text-gray-400 text-center mt-10">Say Hello to begin your onboarding...</div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`max-w-xl p-3 rounded-lg ${m.role === 'user' ? 'bg-blue-600 text-white self-end' : 'bg-gray-100 text-gray-800 self-start'}`}>
            {m.content}
          </div>
        ))}
        {loading && <div className="text-gray-400 self-start">Agent is typing...</div>}
      </div>
      <div className="p-4 border-t flex gap-2">
        <input 
          type="text" 
          disabled={loading}
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 border p-2 rounded text-gray-900 border-gray-300 focus:outline-none focus:border-blue-500" 
          placeholder="Start typing..." 
        />
        <button disabled={loading} onClick={handleSend} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          Send
        </button>
      </div>
    </div>
  );
}
