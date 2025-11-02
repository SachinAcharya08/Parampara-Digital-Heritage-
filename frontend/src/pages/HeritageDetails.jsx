import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';
import HeritageQuiz from '../components/HeritageQuiz';
import HeritageTimeline from '../components/HeritageTimeline';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function HeritageDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [heritageData, setHeritageData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (id) {
      fetchHeritageData(id);
    }
  }, [id]);

  const fetchHeritageData = async (heritageId) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/heritage/sites/${heritageId}/`);
      if (!response.ok) {
        throw new Error(`Failed to fetch data: ${response.statusText}`);
      }
      const data = await response.json();
      console.log('Heritage Data:', data);
      console.log('Embed Link:', data.embed_link);
      setHeritageData(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching heritage data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Function to extract src URL from iframe string
  const extractMapSrc = (embedLink) => {
    if (!embedLink || embedLink === "0") {
      console.log('❌ No valid embed link:', embedLink);
      return null;
    }
    
    // If it's already a URL, return it
    if (embedLink.startsWith('http')) {
      console.log('✅ Direct URL:', embedLink);
      return embedLink;
    }
    
    // Extract src from iframe tag
    const srcMatch = embedLink.match(/src="([^"]+)"/);
    const extractedSrc = srcMatch ? srcMatch[1] : null;
    console.log('🔍 Extracted src from iframe:', extractedSrc);
    return extractedSrc;
  };

  // Helper to safely get district from various response shapes
  const getDistrict = (data) => {
    if (!data) return 'N/A';
    // direct field
    if (data.district) return data.district;
    // nested inside province.sites
    if (data.province && Array.isArray(data.province.sites)) {
      const site = data.province.sites.find(s => s.id === data.id || s.name === data.name);
      if (site && site.district) return site.district;
    }
    // try category.sites
    if (data.category && Array.isArray(data.category.sites)) {
      const site = data.category.sites.find(s => s.id === data.id || s.name === data.name);
      if (site && site.district) return site.district;
    }
    return data.district || 'N/A';
  };

  // Helper to safely get province name from various response shapes
  const getProvinceName = (data) => {
    if (!data) return 'N/A';
    // direct field
    if (data.province_name) return data.province_name;
    // nested object
    if (data.province) {
      if (typeof data.province === 'string') return data.province;
      if (data.province.name) return data.province.name;
      if (data.province.province_name) return data.province.province_name;
    }
    // inside province.sites
    if (data.province && Array.isArray(data.province.sites)) {
      const site = data.province.sites.find(s => s.id === data.id || s.name === data.name);
      if (site && site.province_name) return site.province_name;
    }
    // category.sites fallback
    if (data.category && Array.isArray(data.category.sites)) {
      const site = data.category.sites.find(s => s.id === data.id || s.name === data.name);
      if (site && site.province_name) return site.province_name;
    }
    return data.province_name || 'N/A';
  };

  const getConditionBadge = (condition) => {
    const conditionMap = {
      'E': { label: 'Excellent', color: 'bg-blue-100 text-blue-800' },
      'G': { label: 'Good', color: 'bg-green-100 text-green-800' },
      'F': { label: 'Fair', color: 'bg-yellow-100 text-yellow-800' },
      'P': { label: 'Poor', color: 'bg-red-100 text-red-800' }
    };
    const conditionInfo = conditionMap[condition] || { label: condition, color: 'bg-gray-100 text-gray-800' };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${conditionInfo.color}`}>
        {conditionInfo.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white relative">
      <Navbar />
      
      {/* Overlay to close mobile menu if open */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        style={{ display: 'none' }}
        onClick={() => {/* This will be handled by navbar */}}
      />
      
      <main className="flex-grow relative z-10">
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-base"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border-2 border-red-400 text-red-700 px-6 py-4 rounded-lg mb-4 mx-4 mt-8 relative z-20">
            <p className="font-bold text-lg mb-2">Error: {error}</p>
            <button 
              onClick={() => navigate(-1)}
              className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
            >
              Go back
            </button>
          </div>
        )}

        {heritageData && !loading && (
          <div className="space-y-0 relative z-20">
            {/* Back Button */}
            <div className="px-4 py-4">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-white bg-primary-base hover:bg-accent-gold px-4 py-2 rounded-lg transition-colors shadow-md"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Province
              </button>
            </div>

            {/* Section 1: Hero Landing Section - Thumbnail with Text Overlay */}
            <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
              {heritageData.thumbnail && typeof heritageData.thumbnail === 'string' ? (
                <img
                  src={heritageData.thumbnail.startsWith('http') 
                    ? heritageData.thumbnail 
                    : `${API_BASE}${heritageData.thumbnail}`}
                  alt={heritageData.name}
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                  onError={(e) => {
                    console.error('❌ Thumbnail image failed to load');
                    e.target.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.className = 'w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark';
                    fallback.innerHTML = `<span class="text-9xl">🏛️</span>`;
                    e.target.parentElement.appendChild(fallback);
                  }}
                />
              ) : heritageData.images && heritageData.images.length > 0 ? (
                <img
                  src={heritageData.images[0].image.startsWith('http') 
                    ? heritageData.images[0].image 
                    : `${API_BASE}${heritageData.images[0].image}`}
                  alt={heritageData.name}
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                  onError={(e) => {
                    console.error('❌ Hero image failed to load');
                    e.target.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.className = 'w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark';
                    fallback.innerHTML = `<span class="text-9xl">🏛️</span>`;
                    e.target.parentElement.appendChild(fallback);
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark">
                  <span className="text-9xl">🏛️</span>
                </div>
              )}
              
              {/* Dark Overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              
              {/* Text Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 text-white">
                <div className="max-w-4xl">
                  <h1 className="text-4xl md:text-6xl font-bold mb-2 drop-shadow-lg font-heading">
                    {heritageData.name}
                  </h1>
                  <p className="text-xl md:text-3xl font-medium mb-4 drop-shadow text-white flex items-center gap-2 font-sans">
                    <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {getDistrict(heritageData)}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 md:gap-4 text-lg md:text-xl font-sans">
                    <span className="drop-shadow">{getProvinceName(heritageData)}</span>
              
                  </div>
                  
                  {/* Tags */}
                  {heritageData.tags && heritageData.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {heritageData.tags.map((tag) => (
                        <span 
                          key={tag.id} 
                          className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium border border-white/30 font-sans"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {/* Condition Badge */}
                  <div className="mt-4">
                    {getConditionBadge(heritageData.current_condition)}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Description & Map Side by Side */}
            <div className="bg-white p-6 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left: Description */}
                <div>
                  <h2 className="text-3xl font-bold mb-6 text-primary-base font-heading">About This Heritage Site</h2>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed text-justify font-sans">
                      {heritageData.description}
                    </p>
                  </div>
                </div>

                {/* Right: Map */}
                <div>
                  {(() => {
                    const mapSrc = extractMapSrc(heritageData.embed_link);
                    console.log('🗺️ Final mapSrc:', mapSrc);
                    
                    if (!mapSrc) {
                      return (
                        <div className="bg-yellow-50 p-6 border-l-4 border-yellow-400 rounded">
                          <h2 className="text-lg font-bold mb-2 text-yellow-800 font-heading">🗺️ Map Debug Info</h2>
                          <p className="text-yellow-700 text-sm mb-2 font-sans">
                            <strong>Embed Link Raw:</strong> <code className="bg-yellow-100 px-2 py-1 rounded text-xs">{JSON.stringify(heritageData.embed_link)}</code>
                          </p>
                          <p className="text-yellow-700 text-sm font-sans">
                            {!heritageData.embed_link 
                              ? "❌ No embed_link field in data" 
                              : heritageData.embed_link === "0" 
                              ? "❌ embed_link is '0' (default/empty)" 
                              : "⚠️ Could not extract valid URL from embed_link"}
                          </p>
                        </div>
                      );
                    }
                    
                    return (
                      <div>
                        <h2 className="text-3xl font-bold mb-6 text-primary-base flex items-center gap-3 font-heading">
                          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                          </svg>
                          Location on Map
                        </h2>
                        <div className="rounded-lg overflow-hidden shadow-lg border border-gray-200">
                          <iframe
                            src={mapSrc}
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full"
                            title={`Map location of ${heritageData.name}`}
                          ></iframe>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Section 3: Historical Timeline */}
            <div className="bg-gradient-to-b from-gray-50 to-white py-12">
              <HeritageTimeline heritageData={heritageData} />
            </div>
            
            <div className="bg-gradient-to-br from-primary-base/5 via-accent-gold/5 to-white py-12 px-4 relative z-30">
              <div className="max-w-7xl mx-auto mb-8">
                <div className="flex items-center justify-center mb-3">
                  <div className="h-0.5 w-12 bg-accent-gold rounded"></div>
                  <span className="mx-3 text-accent-gold font-medium text-xs tracking-wider uppercase">Test Your Knowledge</span>
                  <div className="h-0.5 w-12 bg-accent-gold rounded"></div>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-primary-base text-center mb-4 font-heading">
                  Heritage Quiz
                </h2>
                <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8 font-sans">
                  Test your knowledge about {heritageData.name} and its fascinating history
                </p>
              </div>
              <HeritageQuiz heritageData={heritageData} />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default HeritageDetails;
