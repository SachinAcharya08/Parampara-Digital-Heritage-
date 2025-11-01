
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

function AllProvince() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [districtData, setDistrictData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get district ID from URL params or map click
  const districtId = searchParams.get('id');

  useEffect(() => {
    if (districtId) {
      fetchDistrictData(districtId);
    }
  }, [districtId]);

  const fetchDistrictData = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/heritage/provinces/${id}/`);
      if (!response.ok) {
        throw new Error(`Failed to fetch data: ${response.statusText}`);
      }
      const data = await response.json();
      setDistrictData(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching district data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-soft">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Province Details</h1>

        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-base"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <p>Error: {error}</p>
          </div>
        )}

        {!districtId && !loading && (
          <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded">
            <p>Please select a district from the map to view details.</p>
          </div>
        )}

        {districtData && !loading && (
          <div className="space-y-8">
            {/* Province Info */}
            <div className="bg-white shadow-md rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-2">{districtData.name}</h2>
              <p className="text-gray-600">Code: {districtData.code}</p>
            </div>

            {/* Heritage Sites */}
            {districtData.sites && districtData.sites.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Heritage Sites ({districtData.sites.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {districtData.sites.map((site) => (
                    <div 
                      key={site.id} 
                      onClick={() => navigate(`/heritage/${site.id}`)}
                      className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1">
                      {site.images && site.images.length > 0 && (
                        <div className="relative">
                          <img
                            src={site.images[0].image}
                            alt={site.name}
                            className="w-full h-48 object-cover"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                            }}
                          />
                          {site.images.length > 1 && (
                            <span className="absolute top-2 right-2 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs">
                              +{site.images.length - 1} more
                            </span>
                          )}
                        </div>
                      )}
                      <div className="p-4">
                        <h4 className="text-lg font-semibold mb-2">{site.name}</h4>
                        <p className="text-sm text-gray-600 mb-2">
                          <span className="font-medium">Category:</span> {site.category_name}
                        </p>
                        <p className="text-sm text-gray-600 mb-2">
                          <span className="font-medium">Province:</span> {site.province_name}
                        </p>
                        <p className="text-sm text-gray-700 mb-3 line-clamp-3">{site.description}</p>
                        <div className="text-xs text-gray-500 space-y-1 border-t pt-2">
                          <p><span className="font-medium">Location:</span> {site.latitude}, {site.longitude}</p>
                          <p>
                            <span className="font-medium">Condition:</span>{' '}
                            <span className={`px-2 py-0.5 rounded ${
                              site.current_condition === 'G' ? 'bg-green-100 text-green-800' :
                              site.current_condition === 'F' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {site.current_condition === 'G' ? 'Good' : 
                               site.current_condition === 'F' ? 'Fair' : 
                               site.current_condition === 'P' ? 'Poor' : site.current_condition}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Monuments */}
            {districtData.monuments && districtData.monuments.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Monuments ({districtData.monuments.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {districtData.monuments.map((monument) => (
                    <div 
                      key={monument.id} 
                      onClick={() => navigate(`/heritage/${monument.id}`)}
                      className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1">
                      {monument.images && monument.images.length > 0 && (
                        <div className="relative">
                          <img
                            src={monument.images[0].image}
                            alt={monument.name}
                            className="w-full h-48 object-cover"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                            }}
                          />
                          {monument.images.length > 1 && (
                            <span className="absolute top-2 right-2 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs">
                              +{monument.images.length - 1} more
                            </span>
                          )}
                        </div>
                      )}
                      <div className="p-4">
                        <h4 className="text-lg font-semibold mb-2">{monument.name}</h4>
                        <p className="text-sm text-gray-600 mb-2">
                          <span className="font-medium">Category:</span> {monument.category_name}
                        </p>
                        <p className="text-sm text-gray-600 mb-2">
                          <span className="font-medium">Province:</span> {monument.province_name}
                        </p>
                        <p className="text-sm text-gray-700 mb-3 line-clamp-3">{monument.description}</p>
                        <div className="text-xs text-gray-500 space-y-1 border-t pt-2">
                          <p><span className="font-medium">Location:</span> {monument.latitude}, {monument.longitude}</p>
                          <p>
                            <span className="font-medium">Condition:</span>{' '}
                            <span className={`px-2 py-0.5 rounded ${
                              monument.current_condition === 'G' ? 'bg-green-100 text-green-800' :
                              monument.current_condition === 'F' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {monument.current_condition === 'G' ? 'Good' : 
                               monument.current_condition === 'F' ? 'Fair' : 
                               monument.current_condition === 'P' ? 'Poor' : monument.current_condition}
                            </span>
                          </p>
                        </div>
                        <button 
                          className="mt-3 w-full bg-primary-base text-white py-2 rounded hover:bg-accent-gold transition-colors text-sm font-medium"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* No data message */}
            {districtData.sites?.length === 0 && districtData.monuments?.length === 0 && (
              <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
                <p>No heritage sites or monuments found for this province.</p>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default AllProvince;
