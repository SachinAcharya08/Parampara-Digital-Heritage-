import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const API_BASE_URL = 'http://127.0.0.1:8000';

const EventDetailPage = () => {
  const { slug } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEventDetail = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/events/`);
        if (!response.ok) throw new Error('Could not fetch events');
        const data = await response.json();
        const foundEvent = data.results.find(e => e.slug === slug);
        if (foundEvent) setEvent(foundEvent);
        else throw new Error('Event not found');
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEventDetail();
  }, [slug]);

  if (loading) return <div className="text-center p-10">Loading event details...</div>;
  if (error) return <div className="text-center p-10 text-red-500">Error: {error}</div>;
  if (!event) return <div className="text-center p-10">Event not found.</div>;

  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="bg-parampara-background min-h-screen">
      <Navbar />
      <div className="max-w-4xl mx-auto my-8 p-6 sm:p-8 bg-white rounded-xl shadow-lg">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-96 object-cover rounded-xl mb-8" 
        />
        <div className="event-detail-content">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold mb-4 text-gray-900">{event.title}</h1>
          <div className="flex flex-col sm:flex-row gap-x-8 gap-y-2 text-gray-600 mb-6 pb-6 border-b border-parampara-border">
            <span className="font-semibold">Date: <span className="font-normal">{formattedDate}</span></span>
            <span className="font-semibold">Location: <span className="font-normal">{event.location}</span></span>
          </div>
          <div className="text-lg text-gray-800 leading-relaxed whitespace-pre-wrap">
            {event.description}
          </div>
          <div className="mt-8">
            {event.tags?.map((tag, index) => (
              <span key={index} className="inline-block bg-parampara-tag-bg text-parampara-olive text-sm px-4 py-1.5 rounded-full mr-2 mb-2">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EventDetailPage;