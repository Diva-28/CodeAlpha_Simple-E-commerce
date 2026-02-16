
import React, { useState } from 'react';
import { Sparkles, Send, X, Bot } from 'lucide-react';
import { getShoppingAdvice } from '../geminiService';

const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', content: string }[]>([
    { role: 'bot', content: "Hi! I'm your Zenith Shopping Assistant. Looking for anything specific?" }
  ]);

  const handleSend = async () => {
    if (!query.trim()) return;
    
    const userMsg = query;
    setQuery('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const advice = await getShoppingAdvice(userMsg);
      setMessages(prev => [...prev, { role: 'bot', content: advice }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', content: "Oops, I encountered an issue. Try browsing the catalog!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-black text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center gap-2 group"
        >
          <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline font-medium pr-2">Ask Assistant</span>
        </button>
      ) : (
        <div className="bg-white rounded-3xl shadow-2xl w-[90vw] sm:w-[380px] h-[500px] flex flex-col border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-200">
          <div className="bg-black p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-lg">
                <Bot size={18} />
              </div>
              <span className="font-bold tracking-tight">Zenith Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-full">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm ${
                    m.role === 'user' 
                      ? 'bg-black text-white rounded-tr-none' 
                      : 'bg-gray-100 text-gray-800 rounded-tl-none'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-500 px-4 py-2.5 rounded-2xl rounded-tl-none text-sm animate-pulse italic">
                  Assistant is thinking...
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <div className="relative">
              <input 
                type="text"
                placeholder="Suggest a keyboard for gaming..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black pr-12 transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={loading || !query.trim()}
                className="absolute right-2 top-1.5 p-1.5 bg-black text-white rounded-lg disabled:opacity-30 transition-opacity"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assistant;
