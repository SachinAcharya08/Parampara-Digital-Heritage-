import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

function MarketplaceProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (id) fetchProduct(id);
  }, [id]);

  const fetchProduct = async (productId) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/marketplace/products/${productId}/`);
      if (!res.ok) throw new Error(`Failed to fetch product (${res.status})`);
      const data = await res.json();
      setProduct(data);
    } catch (err) {
      console.error('Error fetching product:', err);
      setError(err.message || 'Error fetching product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-soft">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-8">
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-base" />
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <p>Error: {error}</p>
            <button onClick={() => navigate(-1)} className="mt-2 text-sm underline">Go back</button>
          </div>
        )}

        {product && !loading && (
          <div className="space-y-6">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-primary-base hover:text-accent-gold transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>

            <div className="bg-white shadow-md rounded-lg p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/2">
                  {product.images && product.images.length > 0 ? (
                    <div className="space-y-3">
                      <img
                        src={product.images[selectedImage]}
                        alt={product.title}
                        className="w-full h-96 object-cover rounded-lg"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          const fallback = document.createElement('div');
                          fallback.className = 'w-full h-96 flex items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark rounded-lg';
                          fallback.innerHTML = `<span class="text-6xl">🏺</span>`;
                          e.target.parentElement.appendChild(fallback);
                        }}
                      />
                      {product.images.length > 1 && (
                        <div className="flex gap-2">
                          {product.images.map((img, idx) => (
                            <button key={idx} onClick={() => setSelectedImage(idx)} className={`w-20 h-14 overflow-hidden rounded ${idx === selectedImage ? 'ring-2 ring-primary-base' : 'hover:ring-1'}`}>
                              <img 
                                src={img} 
                                alt={`${product.title} ${idx + 1}`} 
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                  const fallback = document.createElement('div');
                                  fallback.className = 'w-full h-full flex items-center justify-center bg-gray-300';
                                  fallback.innerHTML = `<span class="text-xl">🏺</span>`;
                                  e.target.parentElement.appendChild(fallback);
                                }}
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-full h-96 bg-gradient-to-br from-primary-base to-primary-dark flex items-center justify-center rounded-lg">
                      <span className="text-6xl">🏺</span>
                    </div>
                  )}
                </div>

                <div className="md:w-1/2">
                  <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
                  {product.price && (
                    <p className="text-accent-gold font-bold text-lg mb-3">{product.price} {product.currency}</p>
                  )}

                  <p className="text-gray-700 mb-4">{product.short_description || product.description}</p>

                  <div className="space-y-2 text-sm text-gray-700">
                    {product.material && <p><span className="font-medium">Material:</span> {product.material}</p>}
                    {product.origin_community && <p><span className="font-medium">Origin:</span> {product.origin_community}</p>}
                    {product.dimensions && <p><span className="font-medium">Dimensions:</span> {product.dimensions}</p>}
                    {product.tags && product.tags.length > 0 && (
                      <p><span className="font-medium">Tags:</span> {product.tags.join(', ')}</p>
                    )}
                  </div>

                  <div className="mt-6 flex gap-3">
                    {(() => {
                      // Try several possible phone fields returned by the API
                      const phone = product.seller_phone || product.contact_number || product.phone || product.whatsapp_number || product.whatsapp;
                      if (phone) {
                        // normalize phone to digits only, remove + and spaces
                        const normalized = phone.replace(/[^0-9]/g, '');
                        const message = encodeURIComponent(`Hi, I'm interested in your product '${product.title}' (ID: ${product.id}). Is it available?`);
                        const waUrl = `https://wa.me/${normalized}?text=${message}`;
                        return (
                          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-green-600 text-white rounded-full flex items-center gap-2">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                              <path d="M20.52 3.48A11.94 11.94 0 0012 0C5.373 0 0 5.373 0 12c0 2.11.56 4.09 1.62 5.84L0 24l6.39-1.64A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12 0-3.2-1.25-6.18-3.48-8.52zM12 22c-1.9 0-3.76-.5-5.37-1.44l-.38-.22-3.79.97.99-3.7-.25-.38A9.96 9.96 0 012 12C2 6.48 6.48 2 12 2c5.52 0 10 4.48 10 10 0 5.52-4.48 10-10 10z" />
                              <path d="M17.5 14.5c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.78.97-.96 1.18-.18.2-.36.22-.66.07-.3-.15-1.27-.47-2.42-1.48-.9-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.36.45-.54.15-.18.2-.3.3-.5.1-.2 0-.38-.02-.53-.02-.15-.67-1.62-.92-2.22-.24-.6-.49-.5-.67-.51l-.57-.01c-.2 0-.53.07-.81.38-.28.31-1.06 1.04-1.06 2.53 0 1.49 1.09 2.93 1.24 3.13.15.2 2.14 3.3 5.18 4.62 3.04 1.32 3.04.88 3.59.83.55-.05 1.76-.72 2.01-1.41.25-.69.25-1.28.18-1.41-.07-.13-.27-.2-.57-.35z" />
                            </svg>
                            Contact via WhatsApp
                          </a>
                        );
                      }
                      return (
                        <button className="px-4 py-2 border rounded-full text-sm text-gray-600" disabled>
                          Contact info not available
                        </button>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default MarketplaceProduct;
