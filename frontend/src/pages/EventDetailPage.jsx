import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

const EventDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEventDetail = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/events/${id}/`);
        if (!response.ok) {
          throw new Error(response.status === 404 ? 'Event not found' : 'Failed to fetch event details');
        }
        const data = await response.json();
        setEvent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchEventDetail();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="bg-neutral-soft min-h-screen">
        <Navbar />
        <div className="text-center p-10">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-base"></div>
          <p className="mt-4 text-gray-600">Loading event details...</p>
        </div>
        <Footer />
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="bg-neutral-soft min-h-screen">
        <Navbar />
        <div className="text-center p-10">
          <p className="text-red-500 text-xl">Error: {error}</p>
          <a href="/events" className="mt-4 inline-block px-6 py-2 bg-primary-base text-white rounded-lg hover:bg-accent-gold transition-colors">
            Back to Events
          </a>
        </div>
        <Footer />
      </div>
    );
  }
  
  if (!event) {
    return (
      <div className="bg-neutral-soft min-h-screen">
        <Navbar />
        <div className="text-center p-10">
          <p className="text-gray-600 text-xl">Event not found.</p>
          <a href="/events" className="mt-4 inline-block px-6 py-2 bg-primary-base text-white rounded-lg hover:bg-accent-gold transition-colors">
            Back to Events
          </a>
        </div>
        <Footer />
      </div>
    );
  }

  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="bg-neutral-soft min-h-screen">
      <Navbar />
      <div className="max-w-4xl mx-auto my-8 p-6 sm:p-8 bg-white rounded-xl shadow-lg">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-6 px-4 py-2 text-primary-base hover:text-accent-gold transition-colors duration-300 font-medium"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-5 w-5" 
            viewBox="0 0 20 20" 
            fill="currentColor"
          >
            <path 
              fillRule="evenodd" 
              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" 
              clipRule="evenodd" 
            />
          </svg>
          Back
        </button>

        {event.image && (
          <img 
            src={event.image} 
            alt={event.title} 
            className="w-full h-96 object-cover rounded-xl mb-8 shadow-md" 
          />
        )}
        <div className="event-detail-content">
          {event.is_upcoming && (
            <span className="inline-block px-4 py-2 mb-4 text-sm font-semibold text-white bg-accent-gold rounded-full">
              🔔 Upcoming Event
            </span>
          )}
          <h1 className="font-serif text-3xl sm:text-5xl font-bold mb-6 text-primary-base">
            {event.title}
          </h1>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 pb-6 border-b-2 border-gray-200">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📅</span>
              <div>
                <p className="font-semibold text-gray-700">Date</p>
                <p className="text-gray-600">{formattedDate}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <p className="font-semibold text-gray-700">Location</p>
                <p className="text-gray-600">{event.location}</p>
              </div>
            </div>
            {event.category && (
              <div className="flex items-start gap-3">
                <span className="text-2xl">🏷️</span>
                <div>
                  <p className="font-semibold text-gray-700">Category</p>
                  <p className="text-gray-600 capitalize">{event.category}</p>
                </div>
              </div>
            )}
          </div>

          {event.short_description && (
            <div className="mb-6 p-4 bg-neutral-soft rounded-lg">
              <p className="text-lg text-gray-800 italic">"{event.short_description}"</p>
            </div>
          )}
          
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary-base">About This Event</h2>
            <div className="text-lg text-gray-800 leading-relaxed whitespace-pre-wrap">
              {event.description}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t-2 border-gray-200">
            <a 
              href="/events" 
              className="inline-block px-6 py-3 bg-primary-base text-white rounded-lg hover:bg-accent-gold transition-colors duration-300"
            >
              ← Back to All Events
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EventDetailPage;