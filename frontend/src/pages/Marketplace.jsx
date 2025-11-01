
import { useEffect, useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

const Card = ({ children, className = '' }) => (
  <div className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 ${className}`}>
    {children}
  </div>
);

function Marketplace() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/marketplace/products/`);
        if (!res.ok) throw new Error(`Failed to fetch (${res.status})`);
        const data = await res.json();
        if (mounted) setProducts(data);
      } catch (err) {
        if (mounted) setError(err.message || 'Error fetching products');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchProducts();
    return () => { mounted = false };
  }, []);

  return (
    <div className="bg-neutral-soft min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-primary-base mb-6 text-center">Marketplace</h1>

        {loading && (
          <p className="text-center text-gray-600">Loading products...</p>
        )}

        {error && (
          <p className="text-center text-red-600">{error}</p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.length === 0 && (
              <p className="text-center text-gray-600 col-span-full">No products found.</p>
            )}

            {products.map((product) => {
              const img = (product.images && product.images.length > 0) ? product.images[0] : null;
              const title = product.title || product.name || 'Untitled';
              const price = product.price ? `${product.price} ${product.currency || ''}`.trim() : null;
              const description = product.short_description || product.description || '';
              const slug = product.slug || product.id;
              return (
                <Card key={product.id} className="text-left border-l-4 border-accent-gold">
                  <div className="h-40 bg-gray-300 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                    {img ? (
                      <img
                        src={img}
                        alt={title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-500">No image</span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-primary-base">{title}</h3>

                  {price && <p className="text-accent-gold font-bold mt-1">{price}</p>}

                  <p className="text-sm text-gray-600 mt-2 line-clamp-3">{description}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <a
                      href={`/marketplace/product/${product.id}`}
                      className="inline-block px-4 py-2 bg-accent-gold text-white rounded-full text-sm font-medium hover:bg-accent-terracotta transition"
                    >
                      View
                    </a>
                    {/* Buy button removed — contact seller via product detail page */}
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Marketplace;
