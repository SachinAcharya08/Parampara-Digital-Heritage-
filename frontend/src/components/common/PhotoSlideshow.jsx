// src/components/common/PhotoSlideshow.jsx

import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  { id: 1, title: 'Ancient Temple Carvings', color: 'bg-accent-terracotta/30' },
  { id: 2, title: 'Traditional Artisan at Work', color: 'bg-accent-gold/30' },
  { id: 3, title: 'Vibrant Cultural Festival', color: 'bg-feature-red/30' },
];

const PhotoSlideshow = () => {
  // NOTE: In a real application, you would manage the 'currentImageIndex' with React state
  // and use a setInterval hook for automatic sliding and transitions.
  
  // Current image placeholder for static view (let's assume index 0 is visible)
  const currentImage = images[0]; 

  return (
    <section className="relative h-[60vh] overflow-hidden shadow-2xl">
      
      {/* 1. Image Placeholder */}
      <div 
        className={`w-full h-full flex items-center justify-center transition-opacity duration-1000 ${currentImage.color}`}
      >
        <div className="p-8 text-center rounded-lg bg-primary-base/70 backdrop-blur-sm shadow-xl">
          <h1 className="text-4xl sm:text-5xl font-serif font-extrabold text-neutral-soft">
            Preserving our heritage through digital means.
          </h1>
          <p className="text-xl mt-3 text-neutral-soft/90">
            {currentImage.title}
          </p>
        </div>
      </div>
      
      {/* 2. Navigation Arrows */}
      <button 
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-black/30 text-neutral-soft 
                   hover:bg-black/50 transition z-10"
        aria-label="Previous image"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button 
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-black/30 text-neutral-soft 
                   hover:bg-black/50 transition z-10"
        aria-label="Next image"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* 3. Dot Indicators */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
        {images.map((img, index) => (
          <div
            key={img.id}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              index === 0 ? 'bg-accent-gold scale-110 shadow-md' : 'bg-neutral-soft/60 hover:bg-neutral-soft'
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default PhotoSlideshow;