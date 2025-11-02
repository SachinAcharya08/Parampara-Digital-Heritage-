import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/events/${id}/`);
        if (res.status === 404) {
          setError('Event not found');
          setEvent(null);
          return;
        }
        if (!res.ok) throw new Error('Failed to fetch event details');
        const data = await res.json();
        setEvent(data);
      } catch (err) {
        setError(err.message);
        setEvent(null);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  return (
    <div className="bg-parampara-background min-h-screen">
      <Navbar />
      <main className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-4">
          <button
            type="button"
            onClick={() => {
              // Prefer going back in history, fallback to events list
              if (window.history.length > 1) navigate(-1);
              else navigate('/events');
            }}
            className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-primary-base hover:bg-primary-dark focus:outline-none"
          >
            ← Back
          </button>
        </div>
        {loading && <p>Loading...</p>}
        {!loading && error && (
          <p className="text-red-500">{error}</p>
        )}
        {!loading && !error && event && (
          <div className="bg-white rounded-lg shadow p-6">
            <h1 className="font-serif text-3xl mb-4">{event.title || 'Untitled Event'}</h1>
            <p className="text-gray-600 mb-2">Date: {event.date || 'N/A'}</p>
            <p className="text-gray-600 mb-2">Location: {event.location || 'N/A'}</p>
            <p className="mb-4 text-sm text-gray-700">{event.short_description || 'No short description.'}</p>
            {event.image ? (
              <img 
                src={event.image} 
                alt={event.title || 'Event'} 
                className="mb-4 max-w-full h-auto rounded"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = document.createElement('div');
                  fallback.className = 'mb-4 w-full h-64 flex items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark rounded';
                  fallback.innerHTML = `<span class="text-6xl">🎭</span>`;
                  e.target.parentElement.appendChild(fallback);
                }}
              />
            ) : (
              <div className="mb-4 w-full h-64 flex items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark rounded">
                <span className="text-6xl">🎭</span>
              </div>
            )}
            <div className="mb-4">
              <strong>Description:</strong>
              <p>{event.description || 'No description.'}</p>
            </div>
            
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default EventDetails;
