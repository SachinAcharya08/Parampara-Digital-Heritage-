// src/components/common/PhotoSlideshow.jsx

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import image1 from '../../assets/2.-Boudhanath-Stupa-world-heritage-site-Nepal-1024x683.jpeg';
import image2 from '../../assets/popular-places-must-visit-sites-nepal-lumbini.webp';
import image3 from '../../assets/Untitled2-1725039909.jpg';

const images = [
  { id: 1, src: image1, alt: 'Boudhanath Stupa - World Heritage Site', title: 'Preserving our heritage through digital means', subtitle: 'Ancient Temple Carvings' },
  { id: 2, src: image2, alt: 'Popular Heritage Sites in Nepal', title: 'Explore Sacred Sites', subtitle: 'Lumbini - Birthplace of Buddha' },
  { id: 3, src: image3, alt: 'Cultural Heritage', title: 'Discover Cultural Treasures', subtitle: 'Nepal\'s Rich Heritage' },
];

const PhotoSlideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance slideshow every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const currentImage = images[currentIndex]; 

  return (
    <section className="relative h-[90vh] overflow-hidden shadow-2xl">
      
      {/* 1. Image Display */}
      <div className="w-full h-full relative">
        <img 
          src={currentImage.src} 
          alt={currentImage.alt}
          className="w-full h-full object-cover transition-opacity duration-1000"
        />
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Minimal Text Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white mb-2 drop-shadow-lg">
              {currentImage.title}
            </h1>
            <p className="text-base sm:text-lg text-white/90 font-light">
              {currentImage.subtitle}
            </p>
          </div>
        </div>
      </div>
      
      {/* 2. Navigation Arrows */}
      <button 
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-black/30 text-neutral-soft 
                   hover:bg-black/50 transition z-10"
        aria-label="Previous image"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button 
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-black/30 text-neutral-soft 
                   hover:bg-black/50 transition z-10"
        aria-label="Next image"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* 3. Dot Indicators */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3 z-10">
        {images.map((img, index) => (
          <button
            key={img.id}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-accent-gold scale-110 shadow-md' : 'bg-white/60 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default PhotoSlideshow;