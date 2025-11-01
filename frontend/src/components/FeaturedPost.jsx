import { useEffect, useRef, useState } from 'react';
// import { GoogleGenAI, Chat } from "@google/genai"; // API commented out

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

  return null;
};

export default FeaturedPost;
