import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../store';
import { generateAIResponse } from '../services/ai';
import { MessageSquare, X, Send, Trash2, Bot, User, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import clsx from 'clsx';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { messages, addMessage, clearMessages } = useStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userText = input.trim();
    setInput('');
    addMessage({ role: 'user', content: userText });
    
    setIsTyping(true);
    try {
      const response = await generateAIResponse(userText);
      addMessage({ role: 'assistant', content: response });
    } catch (error) {
      toast.error('AI module offline');
      addMessage({ role: 'assistant', content: 'Connection to intelligence core lost.' });
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <div 
        className={clsx(
          "glass-panel mb-4 w-[350px] sm:w-[400px] h-[500px] rounded-2xl flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right shadow-2xl",
          isOpen ? "scale-100 opacity-100 translate-y-0" : "scale-0 opacity-0 translate-y-20 pointer-events-none"
        )}
      >
        <div className="bg-brand-blue/10 border-b border-brand-blue/20 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="text-brand-blue" />
            <h3 className="font-bold">Orbital AI</h3>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => clearMessages()} className="p-1.5 text-gray-500 hover:text-red-500 transition-colors" title="Clear History">
              <Trash2 size={16} />
            </button>
            <button onClick={() => setIsOpen(false)} className="p-1.5 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {messages.length === 0 && (
            <div className="text-center text-gray-500 text-sm mt-8">
              <Bot size={40} className="mx-auto text-brand-blue/50 mb-4 opacity-50" />
              <p>Hello! I am your Orbital AI assistant.</p>
              <p className="mt-2 text-xs">Ask me about the ISS, astronauts, or latest news!</p>
            </div>
          )}
          
          {messages.map((msg) => (
            <div key={msg.id} className={clsx("flex gap-3 max-w-[85%]", msg.role === 'user' ? "ml-auto flex-row-reverse" : "")}>
              <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center shrink-0", msg.role === 'user' ? "bg-brand-purple" : "bg-brand-blue")}>
                {msg.role === 'user' ? <User size={16} className="text-white" /> : <Bot size={16} className="text-white" />}
              </div>
              <div className={clsx("p-3 rounded-2xl text-sm", msg.role === 'user' ? "bg-brand-purple text-white rounded-tr-none" : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-tl-none")}>
                {msg.role === 'assistant' ? (
                  <div className="prose prose-sm dark:prose-invert max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  msg.content
                )}
                <div className={clsx("text-[10px] mt-1 opacity-60 text-right", msg.role === 'user' ? "text-white" : "text-gray-500")}>
                  {format(msg.timestamp, 'HH:mm')}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center shrink-0">
                <Bot size={16} className="text-white" />
              </div>
              <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-tl-none flex items-center gap-2">
                <Loader2 size={16} className="animate-spin text-brand-blue" />
                <span className="text-sm text-gray-500">Processing...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <div className="p-4 border-t glass-panel">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-2"
          >
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask intelligence core..."
              className="flex-1 bg-gray-100 dark:bg-gray-800 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-brand-blue"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2 bg-brand-blue text-white rounded-xl disabled:opacity-50 hover:bg-brand-neon transition-colors"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>

      {/* FAB */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          "w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-transform hover:scale-110",
          isOpen ? "bg-gray-800 rotate-90" : "bg-gradient-to-r from-brand-blue to-brand-purple"
        )}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};
