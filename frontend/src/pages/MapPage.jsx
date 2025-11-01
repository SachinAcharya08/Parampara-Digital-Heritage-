import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';
import NepalMap from '../components/NepalMap';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

const MapPage = () => {
  const navigate = useNavigate();
  const [heritages, setHeritages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHighlightedHeritages = async () => {
      try {
        const response = await fetch(`${API_BASE}/heritage/sites/`);
        if (!response.ok) throw new Error('Failed to fetch heritage sites');
        const data = await response.json();
        
        console.log('Heritage sites data received:', data); // Debug log
        
        // Get first 6 heritage sites or filter by some criteria
        const highlighted = Array.isArray(data) ? data.slice(0, 6) : [];
        console.log('Highlighted heritages:', highlighted); // Debug log
        setHeritages(highlighted);
      } catch (err) {
        console.error('Error fetching heritage sites:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHighlightedHeritages();
  }, []);

  const handleHeritageClick = (heritageId) => {
    navigate(`/heritage/${heritageId}`);
  };

  return (
    <div className="min-h-screen bg-neutral-soft">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-base to-primary-dark text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            Heritage Map of Nepal
          </h1>
          <p className="text-lg md:text-xl text-stone-200 max-w-3xl mx-auto">
            Explore Nepal's rich cultural heritage across all seven provinces. 
            Click on any province to discover its historical treasures.
          </p>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-neutral-soft via-white to-neutral-soft relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent-gold opacity-5 rounded-full -translate-x-32 -translate-y-32"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-base opacity-5 rounded-full translate-x-48 translate-y-48"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-center mb-6">
            <div className="h-0.5 w-12 bg-accent-gold rounded"></div>
            <span className="mx-3 text-accent-gold font-medium text-xs tracking-wider uppercase">
              Interactive Map
            </span>
            <div className="h-0.5 w-12 bg-accent-gold rounded"></div>
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-base mb-3 text-center">
            Discover Heritage Sites by Province
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto text-sm md:text-base">
            Navigate through Nepal's provinces to explore their unique heritage sites, 
            cultural landmarks, and historical significance.
          </p>
          
          {/* Nepal Map Component */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
            <NepalMap />
          </div>

          {/* Map Legend */}
          <div className="mt-8 bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-primary-base mb-4">Map Legend</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-primary-base rounded"></div>
                <span className="text-sm text-gray-700">Default</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-accent-gold rounded"></div>
                <span className="text-sm text-gray-700">Hover/Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🏛️</span>
                <span className="text-sm text-gray-700">Heritage Sites</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎭</span>
                <span className="text-sm text-gray-700">Cultural Events</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlighted Heritage Sites Section */}
      <section className="py-12 md:py-16 bg-white relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-accent-terracotta rounded-full"></div>
          <div className="absolute top-40 right-20 w-24 h-24 border-4 border-feature-red rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-40 h-40 border-4 border-accent-gold rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-center mb-6">
            <div className="h-0.5 w-12 bg-accent-terracotta rounded"></div>
            <span className="mx-3 text-accent-terracotta font-medium text-xs tracking-wider uppercase">
              Featured
            </span>
            <div className="h-0.5 w-12 bg-accent-terracotta rounded"></div>
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-base mb-3 text-center">
            Highlighted Heritage Sites
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto text-sm md:text-base">
            Discover Nepal's most iconic and culturally significant heritage sites
          </p>

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-base"></div>
              <p className="mt-4 text-gray-600">Loading heritage sites...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-12">
              <p className="text-red-500">Error: {error}</p>
            </div>
          )}

          {!loading && !error && heritages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No heritage sites found.</p>
            </div>
          )}

          {!loading && !error && heritages.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {heritages.map((heritage) => (
                <div
                  key={heritage.id}
                  onClick={() => handleHeritageClick(heritage.id)}
                  className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer border-t-4 border-accent-gold hover:border-accent-terracotta transform hover:-translate-y-2"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden bg-gray-200">
                    {heritage.images && heritage.images.length > 0 && heritage.images[0].image ? (
                      <img
                        src={heritage.images[0].image.startsWith('http') 
                          ? heritage.images[0].image 
                          : `${API_BASE}${heritage.images[0].image}`}
                        alt={heritage.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        crossOrigin="anonymous"
                        onError={(e) => {
                          console.error('❌ Image failed to load for:', heritage.name);
                          console.error('Image URL:', heritage.images[0].image);
                          console.error('Error details:', e);
                          e.target.style.display = 'none';
                          const fallback = document.createElement('div');
                          fallback.className = 'w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark';
                          fallback.innerHTML = `
                            <span class="text-6xl mb-2">🏛️</span>
                            <span class="text-white text-sm font-medium px-4 text-center">${heritage.name}</span>
                          `;
                          e.target.parentElement.appendChild(fallback);
                        }}
                        onLoad={(e) => {
                          console.log('✅ Image loaded successfully:', heritage.name, heritage.images[0].image);
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark">
                        <span className="text-6xl mb-2">🏛️</span>
                        <span className="text-white text-sm font-medium px-4 text-center">{heritage.name}</span>
                      </div>
                    )}
                    
                    {/* Province Badge */}
                    {heritage.province_name && (
                      <div className="absolute top-3 left-3 bg-accent-gold/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
                        {heritage.province_name}
                      </div>
                    )}
                    
                    {/* Image Count Badge */}
                    {heritage.images && heritage.images.length > 1 && (
                      <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
                        +{heritage.images.length - 1} photos
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary-base mb-2 group-hover:text-accent-terracotta transition-colors line-clamp-1">
                      {heritage.name}
                    </h3>
                    
                    {/* District Info */}
                    {heritage.district && (
                      <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span className="line-clamp-1">{heritage.district}</span>
                      </div>
                    )}

                    {/* Coordinates */}
                    {heritage.latitude && heritage.longitude && (
                      <div className="flex items-center gap-2 text-gray-500 text-xs mb-3">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM3.707 3.293A1 1 0 002 4v10a1 1 0 00.293.707L6 18.414V5.586L3.707 3.293zM17.707 5.293L14 1.586v12.828l2.293 2.293A1 1 0 0018 16V6a1 1 0 00-.293-.707z" clipRule="evenodd" />
                        </svg>
                        <span>{heritage.latitude}, {heritage.longitude}</span>
                      </div>
                    )}

                    {heritage.description && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {heritage.description}
                      </p>
                    )}

                    {/* Category and Condition */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {heritage.category_name && (
                        <span className="inline-block bg-primary-base/10 text-primary-base px-3 py-1 rounded-full text-xs font-medium">
                          {heritage.category_name}
                        </span>
                      )}
                      {heritage.current_condition && (
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          heritage.current_condition === 'G' ? 'bg-green-100 text-green-800' :
                          heritage.current_condition === 'F' ? 'bg-yellow-100 text-yellow-800' :
                          heritage.current_condition === 'P' ? 'bg-red-100 text-red-800' :
                          heritage.current_condition === 'E' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {heritage.current_condition === 'G' ? 'Good' :
                           heritage.current_condition === 'F' ? 'Fair' :
                           heritage.current_condition === 'P' ? 'Poor' :
                           heritage.current_condition === 'E' ? 'Excellent' :
                           heritage.current_condition}
                        </span>
                      )}
                    </div>

                    {/* Learn More Button */}
                    <button className="w-full bg-gradient-to-r from-primary-base to-primary-dark text-white py-2 px-4 rounded-lg font-medium text-sm group-hover:from-accent-terracotta group-hover:to-feature-red transition-all duration-300">
                      Learn More
                      <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* View All Button */}
          {!loading && !error && heritages.length > 0 && (
            <div className="text-center mt-12">
              <button
                onClick={() => navigate('/all-province')}
                className="bg-primary-base hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-semibold text-base transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                View All Heritage Sites
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Info Cards Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-neutral-soft via-white to-neutral-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-t-4 border-accent-gold">
              <div className="text-4xl mb-4">🗺️</div>
              <h3 className="text-xl font-bold text-primary-base mb-3">
                7 Provinces
              </h3>
              <p className="text-gray-600 text-sm">
                Explore heritage sites across all seven provinces of Nepal, each with its unique cultural identity and historical significance.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-t-4 border-accent-terracotta">
              <div className="text-4xl mb-4">🏛️</div>
              <h3 className="text-xl font-bold text-primary-base mb-3">
                Rich Heritage
              </h3>
              <p className="text-gray-600 text-sm">
                Discover ancient temples, palaces, monuments, and UNESCO World Heritage Sites that showcase Nepal's glorious past.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-t-4 border-feature-red">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold text-primary-base mb-3">
                Cultural Learning
              </h3>
              <p className="text-gray-600 text-sm">
                Learn about the history, architecture, and cultural significance of each heritage site with detailed information.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MapPage;
