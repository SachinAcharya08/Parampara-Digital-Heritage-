// src/pages/Home.jsx

import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Footer from '../components/common/Footer'; // Update path based on structure
import Navbar from '../components/common/Navbar'; // Update path based on structure
import PhotoSlideshow from '../components/common/PhotoSlideshow'; // New import
import NepalMap from '../components/NepalMap'; // Nepal Map import
import ContactForm from "./ContactForm";
import '../styles/index.css';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
// --- Placeholder Data & Components (Reused from initial plan) ---
const eventData = [
  { title: 'Ancient Pottery Workshop', date: 'Oct 28', desc: 'Learn traditional techniques.' },
  { title: 'Local Folk Dance Festival', date: 'Nov 15', desc: 'A vibrant celebration of art.' },
  { title: 'Heritage Site Clean-up', date: 'Dec 01', desc: 'Volunteer for preservation.' },
];

const productData = [
  { name: 'Hand-woven Shawl', price: '$45', img: 'placeholder-1' },
  { name: 'Terracotta Lamp', price: '$20', img: 'placeholder-2' },
  { name: 'Bronze Sculpture', price: '$120', img: 'placeholder-3' },
];

const blogData = [
  { title: 'The Story of Silk Route', excerpt: 'Tracing the historical path of trade...', img: 'blog-1' },
  { title: 'Why Preserve Digital Heritage', excerpt: 'Understanding the importance in the digital age...', img: 'blog-2' },
];

const Card = ({ children, className = '' }) => (
  <div 
    className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 ${className}`}
  >
    {children}
  </div>
);

const InteractiveMapSection = ({ highlight, mapRef }) => (
  <section ref={mapRef} className={`py-16 bg-neutral-soft ${highlight ? 'ring-4 ring-accent-gold ring-offset-2 duration-500' : ''}`}>
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-4xl font-bold text-primary-base mb-4 text-center">
        Explore Heritage Sites Across Nepal
      </h2>
      <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
        Discover Nepal's rich cultural heritage by exploring different provinces. 
        Click on a province to learn more about its historical sites and traditions.
      </p>
      {/* Nepal Map Component */}
      <NepalMap />
      <div className="flex justify-center space-x-4 mt-8">
        {['Events', 'Religious Sites', 'Artisans'].map((tab) => (
          <button 
            key={tab}
            className={`px-6 py-2 rounded-full font-medium transition duration-150 shadow-md
              ${tab === 'Events' ? 'bg-accent-gold text-white' : 'bg-white text-primary-base border border-primary-base/30 hover:bg-neutral-soft'}`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  </section>
);

const EventsSection = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-primary-base mb-8 text-center">
        Upcoming Cultural Events
      </h2>
      <div className="flex space-x-6 overflow-x-auto pb-4">
        {eventData.map((event, index) => (
          <Card key={index} className="flex-shrink-0 w-80 border-t-4 border-accent-terracotta">
            <h3 className="text-xl font-semibold text-feature-red">{event.title}</h3>
            <p className="text-sm text-gray-500 my-2 font-mono">{event.date}</p>
            <p className="text-primary-base">{event.desc}</p>
            <button className="mt-4 text-accent-terracotta hover:text-feature-red font-medium text-sm">
              View Details →
            </button>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const MarketplacePreview = () => {
  const [products, setProducts] = useState(productData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchFeatured = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/marketplace/products/`);
        if (!res.ok) throw new Error(`Failed to fetch products (${res.status})`);
        const data = await res.json();
        // filter featured
        const featured = (data || []).filter((p) => p.is_featured).slice(0, 3);
        if (mounted) setProducts(featured.length ? featured : productData);
      } catch (err) {
        if (mounted) setError(err.message || 'Error fetching featured products');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchFeatured();
    return () => { mounted = false };
  }, []);

  return (
    <section className="py-16 bg-neutral-soft">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-primary-base mb-8">Support Local Artisans</h2>

        {loading && <p className="text-gray-600 mb-4">Loading featured products...</p>}
        {error && <p className="text-red-600 mb-4">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {products.map((product, index) => (
            <Card key={product.id || index} className="text-left border-l-4 border-accent-gold">
              <div className="h-40 bg-gray-300 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                {product.images && product.images.length > 0 ? (
                  <img src={product.images[0]} alt={product.title || product.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gray-500">{product.img || 'No image'}</span>
                )}
              </div>
              <h3 className="text-lg font-semibold text-primary-base">{product.title || product.name}</h3>
              {product.price && <p className="text-accent-gold font-bold mt-1">{product.price} {product.currency || ''}</p>}
            </Card>
          ))}
        </div>

        <a
          href="/marketplace"
          className="inline-block px-8 py-3 bg-accent-gold text-white font-semibold rounded-full shadow-lg hover:bg-accent-terracotta transition duration-300"
        >
          View Marketplace
        </a>
      </div>
    </section>
  );
};

const BlogPreview = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-primary-base mb-8 text-center">
        Latest from the Blog
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {blogData.map((blog, index) => (
          <Card key={index} className="flex flex-col md:flex-row p-4 border-b-2 border-feature-red/50">
            <div className="w-full md:w-1/3 h-32 md:h-auto bg-gray-300 rounded-lg flex-shrink-0 mb-4 md:mb-0 md:mr-4 flex items-center justify-center">
              <span className="text-gray-500">{blog.img}</span>
            </div>
            <div className="flex-grow">
              <h3 className="text-xl font-semibold text-feature-red mb-2">{blog.title}</h3>
              <p className="text-primary-base mb-4 line-clamp-2">{blog.excerpt}</p>
              <a href="#" className="text-accent-terracotta hover:text-feature-red font-medium text-sm">
                Read More →
              </a>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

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