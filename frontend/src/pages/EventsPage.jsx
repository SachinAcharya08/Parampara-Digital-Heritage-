import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import EventCard from '../components/EventCard';

const API_BASE_URL = 'http://127.0.0.1:8000';

const EventsPage = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [nepalEvents, setNepalEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const [upcomingRes, nepalRes] = await Promise.all([
          fetch(`${API_BASE_URL}/events/?category=upcoming`),
          fetch(`${API_BASE_URL}/events/?category=nepal`),
        ]);
        if (!upcomingRes.ok || !nepalRes.ok) throw new Error('Failed to fetch events');
        
        const upcomingData = await upcomingRes.json();
        const nepalData = await nepalRes.json();
        
        setUpcomingEvents(upcomingData.results);
        setNepalEvents(nepalData.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Defensive: ensure `nepalEvents` is an array before calling `.filter`.
  // Also guard against missing `title` or `location` on individual events.
  const _nepalEvents = Array.isArray(nepalEvents) ? nepalEvents : [];
  const filteredNepalEvents = _nepalEvents.filter((event = {}) => {
    const title = (event.title || '').toString().toLowerCase();
    const location = (event.location || '').toString().toLowerCase();
    const term = (searchTerm || '').toLowerCase();
    return title.includes(term) || location.includes(term);
  });

  return (
    <div className="bg-parampara-background">
      <Navbar />
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">

          {/* Left Column: Upcoming Events */}
          <aside className="w-full md:w-1/4">
            <h2 className="font-serif text-3xl mb-6 pb-2 border-b-2 border-parampara-border">
              Upcoming Events
            </h2>
            {loading && <p>Loading...</p>}
            {error && <p className="text-red-500">Error: {error}</p>}
            <div className="flex flex-col gap-6">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map(event => <EventCard key={event.id} event={event} />)
              ) : (
                !loading && <p>No upcoming events found.</p>
              )}
            </div>
          </aside>

          {/* Right Column: Events of Nepal */}
          <section className="w-full md:w-3/4">
            <div className="mb-6">
              <h1 className="font-serif text-4xl mb-4">Events of Nepal</h1>
              <input
                type="text"
                placeholder="Search events by title or location..."
                className="w-full p-3 border border-parampara-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-parampara-olive"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {loading && <p>Loading...</p>}
            {error && <p className="text-red-500">Error: {error}</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNepalEvents.length > 0 ? (
                filteredNepalEvents.map(event => <EventCard key={event.id} event={event} />)
              ) : (
                !loading && <p>No events found matching your search.</p>
              )}
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EventsPage;