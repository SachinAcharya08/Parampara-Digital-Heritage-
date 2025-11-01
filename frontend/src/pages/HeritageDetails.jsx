import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';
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
      setHeritageData(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching heritage data:', err);
    } finally {
      setLoading(false);
    }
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
    <div className="min-h-screen flex flex-col bg-neutral-soft">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8 py-8">
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-base"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <p>Error: {error}</p>
            <button 
              onClick={() => navigate(-1)}
              className="mt-2 text-sm underline"
            >
              Go back
            </button>
          </div>
        )}

        {heritageData && !loading && (
          <div className="space-y-6">
            {/* Back Button */}
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-primary-base hover:text-accent-gold transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Province
            </button>

            {/* Header Section */}
            <div className="bg-white shadow-md rounded-lg p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-grow">
                  <h1 className="text-3xl font-bold mb-2">{heritageData.name}</h1>
                  <p className="text-gray-600 mb-2">
                    <span className="font-medium">Category:</span> {heritageData.category_name}
                  </p>
                  <p className="text-gray-600 mb-2">
                    <span className="font-medium">Province:</span> {heritageData.province_name}
                  </p>
                </div>
                <div>
                  {getConditionBadge(heritageData.current_condition)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Images */}
              <div className="lg:col-span-2 space-y-6">
                {/* Image Gallery */}
                {heritageData.images && heritageData.images.length > 0 && (
                  <div className="bg-white shadow-md rounded-lg overflow-hidden">
                    <div className="relative">
                      <img
                        src={heritageData.images[selectedImage].image.startsWith('http') 
                          ? heritageData.images[selectedImage].image 
                          : `${API_BASE}${heritageData.images[selectedImage].image}`}
                        alt={heritageData.name}
                        className="w-full h-96 object-cover"
                        crossOrigin="anonymous"
                        onError={(e) => {
                          console.error('❌ Main heritage image failed to load');
                          console.error('Image URL:', heritageData.images[selectedImage].image);
                          e.target.style.display = 'none';
                          const fallback = document.createElement('div');
                          fallback.className = 'w-full h-96 flex flex-col items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark';
                          fallback.innerHTML = `
                            <span class="text-6xl mb-4">🏛️</span>
                            <span class="text-white text-lg font-medium px-4 text-center">No Image Available</span>
                          `;
                          e.target.parentElement.appendChild(fallback);
                        }}
                        onLoad={() => {
                          console.log('✅ Main heritage image loaded successfully');
                        }}
                      />
                      {heritageData.images.length > 1 && (
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                          {heritageData.images.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setSelectedImage(index)}
                              className={`w-3 h-3 rounded-full transition-all ${
                                index === selectedImage 
                                  ? 'bg-white scale-125' 
                                  : 'bg-white/50 hover:bg-white/75'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    
                    {/* Image Thumbnails */}
                    {heritageData.images.length > 1 && (
                      <div className="p-4 grid grid-cols-4 md:grid-cols-6 gap-2">
                        {heritageData.images.map((image, index) => (
                          <button
                            key={image.id}
                            onClick={() => setSelectedImage(index)}
                            className={`relative overflow-hidden rounded border-2 transition-all ${
                              index === selectedImage 
                                ? 'border-primary-base' 
                                : 'border-transparent hover:border-gray-300'
                            }`}
                          >
                            <img
                              src={image.image.startsWith('http') 
                                ? image.image 
                                : `${API_BASE}${image.image}`}
                              alt={`${heritageData.name} ${index + 1}`}
                              className="w-full h-16 object-cover"
                              crossOrigin="anonymous"
                              onError={(e) => {
                                console.error('❌ Thumbnail image failed to load:', image.image);
                                e.target.style.display = 'none';
                                const fallback = document.createElement('div');
                                fallback.className = 'w-full h-16 flex items-center justify-center bg-gray-300';
                                fallback.innerHTML = `<span class="text-2xl">🏛️</span>`;
                                e.target.parentElement.appendChild(fallback);
                              }}
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Image Details */}
                    {heritageData.images[selectedImage]?.description && (
                      <div className="px-4 pb-4 border-t">
                        <div className="pt-4 space-y-2">
                          <p className="text-sm text-gray-700">
                            <span className="font-medium">Description:</span> {heritageData.images[selectedImage].description}
                          </p>
                          {heritageData.images[selectedImage].timeline_info && (
                            <p className="text-sm text-gray-700">
                              <span className="font-medium">Timeline:</span> {heritageData.images[selectedImage].timeline_info}
                            </p>
                          )}
                          {heritageData.images[selectedImage].phase && (
                            <p className="text-sm text-gray-700">
                              <span className="font-medium">Phase:</span> {heritageData.images[selectedImage].phase}
                            </p>
                          )}
                          {heritageData.images[selectedImage].date_start && heritageData.images[selectedImage].date_end && (
                            <p className="text-sm text-gray-700">
                              <span className="font-medium">Period:</span> {heritageData.images[selectedImage].date_start} to {heritageData.images[selectedImage].date_end}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right Column - Info & Map */}
              <div className="space-y-6">
                {/* Location Details */}
                <div className="bg-white shadow-md rounded-lg p-6">
                  <h2 className="text-xl font-semibold mb-4">Location Details</h2>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Coordinates</p>
                      <p className="text-gray-800">{heritageData.latitude}, {heritageData.longitude}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Province</p>
                      <p className="text-gray-800">{heritageData.province_name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Current Condition</p>
                      <div className="mt-1">
                        {getConditionBadge(heritageData.current_condition)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Map */}
                <div className="bg-white shadow-md rounded-lg overflow-hidden">
                  <div className="p-4 bg-gray-50 border-b">
                    <h2 className="text-xl font-semibold">Map Location</h2>
                  </div>
                  <div className="relative w-full h-80">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.5450735573904!2d85.30966427453554!3d27.70045212579717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a96a1ce13%3A0xfd44672c7fd5f82a!2sDharahara!5e0!3m2!1sen!2snp!4v1762002588922!5m2!1sen!2snp" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen="" 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="p-4 bg-gray-50 border-t">
                    <a
                      href="https://www.google.com/maps/place/Dharahara/@27.7004521,85.3096643,17z/data=!3m1!4b1!4m6!3m5!1s0x39eb198a96a1ce13:0xfd44672c7fd5f82a!8m2!3d27.7004521!4d85.3122392!16zL20vMDZ5ZnB5?entry=ttu&g_ep=EgoyMDI1MDEyOS4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-base hover:text-accent-gold text-sm flex items-center gap-1"
                    >
                      <span>View in Google Maps</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Historical Timeline Component - Full Width */}
            <HeritageTimeline heritageData={heritageData} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default HeritageDetails;
