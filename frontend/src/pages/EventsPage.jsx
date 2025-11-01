import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const API_BASE_URL = 'http://127.0.0.1:8000';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/events/`);
        if (!res.ok) throw new Error('Failed to fetch events');
        const data = await res.json();
        setEvents(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const filteredEvents = events.filter(event => {
    const title = (event.title || '').toLowerCase();
    const location = (event.location || '').toLowerCase();
    const term = searchTerm.toLowerCase();
    return title.includes(term) || location.includes(term);
  });

  return (
    <div className="bg-parampara-background min-h-screen">
      <Navbar />
      <main className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl mb-6">Events</h1>
        <input
          type="text"
          placeholder="Search events by title or location..."
          className="w-full p-3 mb-6 border border-parampara-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-parampara-olive"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.length > 0 ? (
            filteredEvents.map(event => (
              <div key={event.id} className="bg-white rounded-lg shadow p-6 flex flex-col">
                <h2 className="font-bold text-xl mb-2">{event.title}</h2>
                <p className="text-gray-600 mb-1">{event.date} | {event.location}</p>
                <p className="mb-2 text-sm text-gray-700">{event.short_description}</p>
                <a href={`/events/${event.slug}`} className="mt-auto text-parampara-olive hover:underline">View Details</a>
              </div>
            ))
          ) : (
            !loading && <p>No events found.</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EventsPage;
