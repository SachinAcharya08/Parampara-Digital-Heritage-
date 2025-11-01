// src/pages/Home.jsx

import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Footer from '../components/common/Footer'; // Update path based on structure
import Navbar from '../components/common/Navbar'; // Update path based on structure
import PhotoSlideshow from '../components/common/PhotoSlideshow'; // New import
import NepalMap from '../components/NepalMap'; // Nepal Map import
import ContactForm from "./ContactForm";
import '../styles/index.css';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

const Card = ({ children, className = '' }) => (
  <div 
    className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 ${className}`}
  >
    {children}
  </div>
);

const InteractiveMapSection = ({ highlight, mapRef }) => (
  <section 
    ref={mapRef} 
    className={`py-12 md:py-16 bg-gradient-to-br from-neutral-soft via-white to-neutral-soft relative overflow-hidden ${highlight ? 'ring-4 ring-accent-gold ring-offset-2 duration-500' : ''}`}
  >
    {/* Decorative Elements */}
    <div className="absolute top-0 left-0 w-64 h-64 bg-accent-gold opacity-5 rounded-full -translate-x-32 -translate-y-32"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-base opacity-5 rounded-full translate-x-48 translate-y-48"></div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="flex items-center justify-center mb-3">
        <div className="h-0.5 w-12 bg-accent-gold rounded"></div>
        <span className="mx-3 text-accent-gold font-medium text-xs tracking-wider uppercase">Heritage Sites</span>
        <div className="h-0.5 w-12 bg-accent-gold rounded"></div>
      </div>
      
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-base mb-3 text-center">
        Explore Heritage Sites Across Nepal
      </h2>
      <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto text-sm md:text-base">
        Discover Nepal's rich cultural heritage by exploring different provinces. 
        Click on a province to learn more about its historical sites and traditions.
      </p>
      {/* Nepal Map Component */}
      <NepalMap />
    </div>
  </section>
);

const EventsSection = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${API_BASE}/events/`);
        if (!res.ok) throw new Error('Failed to fetch events');
        const data = await res.json();
        setEvents(Array.isArray(data) ? data.slice(0, 3) : []); // Get first 3 events
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <section className="py-12 md:py-16 bg-white relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-accent-terracotta rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border-4 border-feature-red rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 border-4 border-accent-gold rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-center mb-3">
          <div className="h-0.5 w-12 bg-accent-terracotta rounded"></div>
          <span className="mx-3 text-accent-terracotta font-medium text-xs tracking-wider uppercase">Events</span>
          <div className="h-0.5 w-12 bg-accent-terracotta rounded"></div>
        </div>
        
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-base mb-3 text-center">
          Upcoming Cultural Events
        </h2>
        <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto text-sm md:text-base">
          Join us in celebrating Nepal's vibrant cultural traditions
        </p>
        
        {loading && <p className="text-center text-gray-600 text-sm">Loading events...</p>}
        {error && <p className="text-center text-red-500 text-sm">Error: {error}</p>}
        
        <div className="flex space-x-4 md:space-x-6 overflow-x-auto pb-4 scrollbar-hide">
          {events.map((event) => (
            <Card key={event.id} className="flex-shrink-0 w-72 md:w-80 border-t-4 border-accent-terracotta hover:border-feature-red transition-colors">
              {event.image && (
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-36 md:h-40 object-cover rounded-lg mb-3"
                />
              )}
              <h3 className="text-lg md:text-xl font-semibold text-feature-red line-clamp-2">{event.title}</h3>
              <p className="text-xs md:text-sm text-gray-500 my-2 font-mono">
                {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
              <p className="text-primary-base text-sm line-clamp-2">{event.short_description}</p>
              <a 
                href={`/events/${event.id}`}
                className="mt-3 inline-block text-accent-terracotta hover:text-feature-red font-medium text-sm"
              >
                View Details →
              </a>
            </Card>
          ))}
        </div>
        
        {!loading && events.length > 0 && (
          <div className="text-center mt-8">
            <a
              href="/events"
              className="inline-block px-6 md:px-8 py-2.5 md:py-3 bg-gradient-to-r from-feature-red to-accent-terracotta text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition duration-300 text-sm md:text-base"
            >
              View All Events
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

const MarketplacePreview = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/marketplace/products/`);
        if (!res.ok) throw new Error(`Failed to fetch products (${res.status})`);
        const data = await res.json();
        // Get first 3 products
        if (mounted) setProducts(Array.isArray(data) ? data.slice(0, 3) : []);
      } catch (err) {
        if (mounted) setError(err.message || 'Error fetching products');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchProducts();
    return () => { mounted = false };
  }, []);

  const calculateDiscount = (originalPrice, currentPrice) => {
    if (!originalPrice || !currentPrice || originalPrice <= currentPrice) return null;
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  };

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-amber-50 to-neutral-soft relative overflow-hidden">
      {/* Decorative Elements */}
      {/* <div className="absolute top-0 right-0 w-96 h-96 bg-accent-gold opacity-10 rounded-full translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-terracotta opacity-10 rounded-full -translate-x-32 translate-y-32"></div>
       */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="flex items-center justify-center mb-3">
          <div className="h-0.5 w-12 bg-accent-gold rounded"></div>
          <span className="mx-3 text-accent-gold font-medium text-xs tracking-wider uppercase">Marketplace</span>
          <div className="h-0.5 w-12 bg-accent-gold rounded"></div>
        </div>
        
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-base mb-3">
          Support Local Artisans
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-sm md:text-base">
          Discover authentic handcrafted products from talented local artisans
        </p>

        {loading && <p className="text-gray-600 mb-4 text-sm">Loading featured products...</p>}
        {error && <p className="text-red-600 mb-4 text-sm">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {products.map((product) => {
            const discount = calculateDiscount(product.original_price, product.price);
            
            return (
              <Card key={product.id} className="text-left overflow-hidden hover:scale-105 hover:shadow-2xl transition-all duration-300 border border-accent-gold/20">
                {/* Product Image */}
                <div className="relative h-48 md:h-56 bg-gray-200 rounded-xl mb-3 overflow-hidden">
                  {product.images && product.images.length > 0 ? (
                    <img 
                      src={product.images[0]} 
                      alt={product.title} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                      No image
                    </div>
                  )}
                  
                  {/* Discount Badge */}
                  {discount && (
                    <div className="absolute top-2 left-2 bg-black text-white px-2.5 py-1 rounded-full text-xs font-semibold">
                      {discount}% OFF
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <h3 className="text-base md:text-lg font-semibold text-primary-base mb-2 line-clamp-2">{product.title}</h3>
                
                {/* Price Section */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl md:text-2xl font-bold text-primary-base">
                    ${product.price}
                  </span>
                  {product.original_price && product.original_price > product.price && (
                    <span className="text-gray-400 line-through text-base md:text-lg">
                      ${product.original_price}
                    </span>
                  )}
                </div>

                {/* Rating */}
                {product.rating && (
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex text-yellow-400 text-sm">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>
                          {i < Math.floor(product.rating) ? '★' : '☆'}
                        </span>
                      ))}
                    </div>
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs font-semibold">
                      {product.rating.toFixed(1)}
                    </span>
                  </div>
                )}

                {/* Add to Cart Button */}
                <a
                  href={`/marketplace/${product.id}`}
                  className="flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-primary-base to-accent-gold text-white font-semibold rounded-lg hover:from-accent-gold hover:to-accent-terracotta transition-all duration-300 shadow-md hover:shadow-lg text-sm"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-4 w-4" 
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                  >
                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                  </svg>
                  View Product
                </a>
              </Card>
            );
          })}
        </div>

        <a
          href="/marketplace"
          className="inline-block px-6 md:px-8 py-2.5 md:py-3 bg-gradient-to-r from-accent-gold to-accent-terracotta text-white font-bold rounded-full shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition duration-300 text-sm md:text-base"
        >
          View Marketplace
        </a>
      </div>
    </section>
  );
};

const BlogPreview = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`${API_BASE}/blogs/posts/`);
        if (!res.ok) throw new Error('Failed to fetch blogs');
        const data = await res.json();
        setBlogs(Array.isArray(data) ? data.slice(0, 2) : []); // Get first 2 blog posts
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-white via-red-50 to-white relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10 w-40 h-40 bg-feature-red rounded-lg rotate-12"></div>
        <div className="absolute bottom-32 left-20 w-32 h-32 bg-accent-terracotta rounded-lg -rotate-12"></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-accent-gold rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-center mb-3">
          <div className="h-0.5 w-12 bg-feature-red rounded"></div>
          <span className="mx-3 text-feature-red font-medium text-xs tracking-wider uppercase">Blog</span>
          <div className="h-0.5 w-12 bg-feature-red rounded"></div>
        </div>
        
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-base mb-3 text-center">
          Latest from the Blog
        </h2>
        <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto text-sm md:text-base">
          Stories, insights, and perspectives on preserving our heritage
        </p>
        
        {loading && <p className="text-center text-gray-600 text-sm">Loading blogs...</p>}
        {error && <p className="text-center text-red-500 text-sm">Error: {error}</p>}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogs.map((blog) => (
            <Card key={blog.id} className="flex flex-col md:flex-row p-4 border-l-4 border-feature-red hover:shadow-2xl hover:border-accent-gold transition-all duration-300 group">
              {blog.featured_image && (
                <div className="w-full md:w-1/3 h-40 md:h-auto rounded-lg flex-shrink-0 mb-3 md:mb-0 md:mr-4 overflow-hidden">
                  <img 
                    src={blog.featured_image} 
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="flex-grow flex flex-col">
                <h3 className="text-lg md:text-xl font-semibold text-feature-red mb-2 group-hover:text-accent-gold transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                {blog.author && (
                  <p className="text-xs md:text-sm text-gray-500 mb-2 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    By {blog.author}
                  </p>
                )}
                <p className="text-primary-base text-sm mb-3 line-clamp-2 md:line-clamp-3 flex-grow">
                  {blog.excerpt || blog.content?.substring(0, 150) + '...'}
                </p>
                <a 
                  href={`/blogs/${blog.slug || blog.id}`}
                  className="inline-flex items-center gap-1.5 text-accent-terracotta hover:text-feature-red font-medium text-sm mt-auto"
                >
                  Read More 
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </Card>
          ))}
        </div>
        
        {!loading && blogs.length > 0 && (
          <div className="text-center mt-8">
            <a
              href="/blogs"
              className="inline-block px-6 md:px-8 py-2.5 md:py-3 bg-gradient-to-r from-feature-red to-accent-terracotta text-white font-bold rounded-full shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition duration-300 text-sm md:text-base"
            >
              View All Blog Posts
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

// --- Home Page Main Component ---
const Home = () => {
  const location = useLocation();
  const mapRef = useRef(null);
  const [highlightMap, setHighlightMap] = useState(false);

  useEffect(() => {
    if (location.state?.scrollToMap) {
      setHighlightMap(true);
      setTimeout(() => {
        if (mapRef.current) {
          mapRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
      // Remove highlight after 2s
      setTimeout(() => setHighlightMap(false), 2000);
    }
  }, [location.state]);

  return (
    <div className="bg-neutral-soft min-h-screen">
      <Navbar />
      <main>
        <PhotoSlideshow /> 
        <InteractiveMapSection highlight={highlightMap} mapRef={mapRef} />
        <EventsSection />
        <MarketplacePreview />
        <BlogPreview />
      </main>
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Home;