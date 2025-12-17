import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Download, X, MessageSquare, ChevronDown } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

export const ResumeAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello. I am Fanelesibonge's AI assistant. Ask me about his coding skills, project details, or generate a tailored cover letter." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      // Send history context along with the new message
      const historyContext = messages.map(m => ({ role: m.role, text: m.text }));
      const response = await sendMessageToGemini(historyContext, userMessage);
      
      if (response) {
        setMessages(prev => [...prev, { role: 'model', text: response }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, but I'm having trouble connecting right now. Please try again later.", isError: true }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Mock function to simulate resume download
  const downloadResume = () => {
    alert("In a real deployment, this would trigger a PDF download of the resume.");
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center ${isOpen ? 'bg-zinc-800 text-white' : 'bg-white text-black'}`}
        aria-label="Toggle AI Assistant"
      >
        {isOpen ? <X size={28} /> : <Bot size={28} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-6 z-50 w-[95vw] md:w-[450px] h-[600px] bg-black border border-zinc-800 rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300 origin-bottom-right">
          <style>{`
            @keyframes slideInUp {
              from { opacity: 0; transform: translateY(20px) scale(0.95); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
          `}</style>
          
          {/* Header */}
          <div className="bg-zinc-900 p-5 border-b border-zinc-800 flex justify-between items-center shrink-0">
            <div>
               <h3 className="font-bold text-white flex items-center gap-2 text-lg">
                 <Bot size={20} className="text-gray-300"/> 
                 AI Career Assistant
               </h3>
               <p className="text-sm text-green-400 flex items-center gap-1.5 mt-1">
                 <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                 Online
               </p>
            </div>
            
            <div className="flex items-center gap-3">
               <button 
                  onClick={downloadResume}
                  className="p-2 hover:bg-zinc-800 rounded text-gray-400 hover:text-white transition-colors"
                  title="Download Resume"
               >
                  <Download size={20} />
               </button>
               <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-zinc-800 rounded text-gray-400 hover:text-white transition-colors"
               >
                  <ChevronDown size={20} />
               </button>
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-zinc-950/50" style={{ animation: 'slideInUp 0.3s ease-out' }}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-base ${msg.role === 'model' ? 'bg-zinc-800 text-white' : 'bg-white text-black'}`}>
                  {msg.role === 'model' ? <Bot size={18} /> : <User size={18} />}
                </div>
                <div className={`px-4 py-3 rounded-lg max-w-[85%] text-lg leading-relaxed ${
                  msg.role === 'model' 
                    ? 'bg-zinc-900 text-gray-300 border border-zinc-800' 
                    : 'bg-white text-black'
                }`}>
                  {msg.isError ? <span className="text-red-400">{msg.text}</span> : msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-start gap-3">
                 <div className="w-9 h-9 rounded-full bg-zinc-800 text-white flex items-center justify-center">
                  <Bot size={18} />
                </div>
                <div className="bg-zinc-900 border border-zinc-800 px-5 py-4 rounded-lg">
                  <Loader2 className="animate-spin h-5 w-5 text-gray-500" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-zinc-950 border-t border-zinc-900 flex gap-3 shrink-0">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask a question..."
              className="flex-1 bg-zinc-900 text-white border border-zinc-800 rounded-md px-4 py-3 text-lg focus:outline-none focus:border-gray-600 transition-colors"
            />
            <button 
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="bg-white text-black px-4 py-3 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};