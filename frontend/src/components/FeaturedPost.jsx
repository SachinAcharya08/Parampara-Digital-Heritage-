import React, { useState, useRef, useEffect } from 'react';
// import { GoogleGenAI, Chat } from "@google/genai"; // API commented out
import { ChatBubbleIcon, CloseIcon, SendIcon, SparklesIcon, SpinnerIcon } from './icons.jsx';

const FeaturedPost = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const fetchPosts = async () => {
        setIsLoading(true);
        try {
          const BASE_API = process.env.REACT_APP_API_BASE_URL || '';
          const res = await fetch(`${BASE_API}/blogs/posts/`);
          if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
          const data = await res.json();
          const first = Array.isArray(data) ? data[0] : null;
          const modelText = first
            ? `Namaste! Here's a recent post:\n\nTitle: ${first.title}\n\n${first.caption}`
            : 'Namaste! No posts found.';
          setMessages([{ role: 'model', text: modelText }]);
        } catch (err) {
          console.warn('Failed to fetch posts:', err);
          setMessages([{ role: 'model', text: `Namaste! (Frontend-only mode) — failed to load posts: ${err.message || err}` }]);
        } finally {
          setIsLoading(false);
        }
      };

      fetchPosts();
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const modelMessage = { role: 'model', text: "This is a mock response!" };
      setMessages(prev => [...prev, modelMessage]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <div className="fixed bottom-0 right-0 m-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className={`bg-brand-gold text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center hover:bg-brand-gold-dark transition-all transform hover:scale-110 ${isOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}
        >
          <ChatBubbleIcon className="w-8 h-8" />
        </button>
      </div>

      {/* Chatbot Window */}
      <div className={`fixed bottom-0 right-0 sm:m-6 h-full w-full sm:h-auto sm:max-h-[700px] sm:w-[400px] bg-white shadow-2xl rounded-lg flex flex-col transition-transform duration-300 ease-in-out z-50 ${isOpen ? 'translate-x-0' : 'translate-x-full sm:translate-x-[450px]'}`}>
        <header className="bg-brand-primary text-white p-4 flex justify-between items-center rounded-t-lg">
          <div className="flex items-center">
            <SparklesIcon className="w-6 h-6 mr-2" />
            <h3 className="text-xl font-bold">Ask <span className="font-devanagari tracking-normal">परम्परा</span></h3>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-1 rounded-full hover:bg-white/20">
            <CloseIcon className="w-6 h-6" />
          </button>
        </header>

        <div className="flex-1 p-4 overflow-y-auto bg-brand-background">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-xl px-4 py-2 ${msg.role === 'user' ? 'bg-brand-gold text-white' : 'bg-stone-200 text-gray-800'}`}>
                  <p className="text-sm" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }}></p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-xl px-4 py-2 bg-stone-200 text-gray-800">
                  <SpinnerIcon className="w-5 h-5 text-gray-500" />
                </div>
              </div>
            )}
          </div>
          <div ref={messagesEndRef} />
        </div>

        <footer className="p-3 border-t bg-white rounded-b-lg">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-grow w-full px-4 py-2 text-brand-primary bg-brand-background border-2 border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-brand-gold transition"
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading || !input.trim()} className="bg-brand-gold text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-brand-gold-dark disabled:bg-stone-300">
              <SendIcon className="w-5 h-5" />
            </button>
          </form>
        </footer>
      </div>
    </>
  );
};

export default FeaturedPost;
