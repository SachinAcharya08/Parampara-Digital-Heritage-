import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';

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
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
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
                        src={heritageData.images[selectedImage].image}
                        alt={heritageData.name}
                        className="w-full h-96 object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/800x600?text=No+Image';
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
                              src={image.image}
                              alt={`${heritageData.name} ${index + 1}`}
                              className="w-full h-16 object-cover"
                              onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/150?text=No+Image';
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

                {/* Description */}
                <div className="bg-white shadow-md rounded-lg p-6">
                  <h2 className="text-xl font-semibold mb-4">Description</h2>
                  <p className="text-gray-700 leading-relaxed">{heritageData.description}</p>
                </div>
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
                    {GOOGLE_MAPS_API_KEY ? (
                      <iframe
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        style={{ border: 0 }}
                        src={`https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_API_KEY}&q=${heritageData.latitude},${heritageData.longitude}&zoom=15`}
                        allowFullScreen
                      />
                    ) : (
                      // Fallback to Google Maps link if no API key
                      <div className="h-full flex flex-col items-center justify-center bg-gray-100 p-4">
                        <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <p className="text-gray-600 mb-4 text-center">Google Maps API key not configured</p>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${heritageData.latitude},${heritageData.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-primary-base text-white px-4 py-2 rounded hover:bg-accent-gold transition-colors"
                        >
                          Open in Google Maps
                        </a>
                      </div>
                    )}
                  </div>
                  <div className="p-4 bg-gray-50 border-t">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${heritageData.latitude},${heritageData.longitude}`}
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

                {/* Additional Info */}
                {heritageData.id && (
                  <div className="bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Additional Information</h2>
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-600">
                        <span className="font-medium">Heritage ID:</span>
                        <br />
                        <span className="text-xs text-gray-500 break-all">{heritageData.id}</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default HeritageDetails;
