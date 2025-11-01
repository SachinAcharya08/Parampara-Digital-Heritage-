import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

function HeritageTimeline({ heritageData }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartY, setTouchStartY] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Get timeline images from heritage data
  const timelineImages = heritageData?.images || [];
  const totalImages = timelineImages.length;
  const ROTATION_STEP = totalImages > 0 ? 360 / totalImages : 0;
  const SWIPE_THRESHOLD = 50;

  useEffect(() => {
    // Initialize with first image
    if (totalImages > 0) {
      setCurrentIndex(0);
    }
  }, [totalImages]);

  const updateCarousel = (newIndex) => {
    if (isTransitioning || totalImages === 0) return;
    
    setIsTransitioning(true);
    const calculatedIndex = (newIndex % totalImages + totalImages) % totalImages;
    setCurrentIndex(calculatedIndex);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 700);
  };

  const handleNext = () => {
    updateCarousel(currentIndex + 1);
  };

  const handlePrev = () => {
    updateCarousel(currentIndex - 1);
  };

  const handleTouchStart = (e) => {
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e) => {
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY - touchEndY;

    if (diff > SWIPE_THRESHOLD) {
      updateCarousel(currentIndex + 1);
    } else if (diff < -SWIPE_THRESHOLD) {
      updateCarousel(currentIndex - 1);
    }
    
    setTouchStartY(0);
  };

  if (!heritageData || totalImages === 0) {
    return (
      <div className="bg-gray-50 shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-primary-base">Historical Timeline</h2>
        <p className="text-gray-600">No timeline images available for this heritage site.</p>
      </div>
    );
  }

  const rotationAngle = -currentIndex * ROTATION_STEP;
  const activeImage = timelineImages[currentIndex];

  return (
    <div className="bg-gray-50 shadow-md rounded-lg overflow-hidden">
      <div className="px-4 py-6 md:px-6 md:py-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-primary-base text-center">Historical Timeline</h2>
        
        <div className="flex flex-col items-center">
          {/* Content Wrapper */}
          <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8">
            
            {/* 3D Carousel Images - Left Side */}
            <div className="w-full lg:w-auto flex-shrink-0">
              <div 
                className="relative flex justify-center items-center mx-auto"
                style={{
                  height: '280px',
                  width: '280px',
                  maxWidth: '100%',
                  perspective: '1000px'
                }}
              >
                <div
                  className="relative w-full h-full"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${rotationAngle}deg)`,
                    transition: 'transform 0.7s ease-in-out'
                  }}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {timelineImages.map((image, index) => {
                    const isActive = index === currentIndex;
                    const imageRotation = index * ROTATION_STEP;
                    const inverseAngle = isActive ? -rotationAngle : 0;
                    
                    return (
                      <div
                        key={image.id}
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden shadow-2xl select-none cursor-grab ${
                          isActive ? 'z-10 opacity-100' : 'z-0 opacity-0'
                        }`}
                        style={{
                          width: '220px',
                          height: '220px',
                          maxWidth: '80vw',
                          maxHeight: '80vw',
                          transform: isActive 
                            ? `rotateX(${inverseAngle}deg) translateZ(300px) scale(1)`
                            : `rotateX(${imageRotation}deg) translateZ(300px) scale(0.9)`,
                          transition: 'transform 0.7s ease-in-out, opacity 0.3s ease-in-out',
                          backfaceVisibility: 'hidden'
                        }}
                      >
                        <img
                          src={image.image.startsWith('http') 
                            ? image.image 
                            : `${API_BASE}${image.image}`}
                          alt={image.description || `${heritageData.name} - Image ${index + 1}`}
                          className="w-full h-full object-cover pointer-events-none"
                          onError={(e) => {
                            console.error('❌ Timeline image failed to load:', image.image);
                            e.target.style.display = 'none';
                            const fallback = document.createElement('div');
                            fallback.className = 'w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900';
                            fallback.innerHTML = `<span class="text-6xl">🏛️</span>`;
                            e.target.parentElement.appendChild(fallback);
                          }}
                          onLoad={() => {
                            console.log('✅ Timeline image loaded for:', image.phase || image.timeline_info);
                          }}
                          draggable="false"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Text Content - Right Side */}
            <div 
              className={`w-full lg:max-w-xl text-left transition-all ease-in-out ${
                isTransitioning ? 'opacity-0 translate-y-3 duration-200' : 'opacity-100 translate-y-0 duration-500'
              }`}
              style={{
                minHeight: '400px'
              }}
            >
              <div className="inline-block mb-3">
                <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1.5 rounded-md uppercase tracking-wide">
                  Heritage Timeline
                </span>
              </div>
              
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-base mb-4 uppercase leading-tight line-clamp-2">
                {activeImage?.phase || heritageData.name}
              </h3>
              
              {activeImage?.timeline_info && (
                <p className="text-lg md:text-xl text-accent-gold font-semibold mb-3">
                  📅 {activeImage.timeline_info} A.D.
                </p>
              )}
              
              {activeImage?.date_start && activeImage?.date_end && (
                <p className="text-sm md:text-base text-gray-600 mb-4 font-medium">
                  <span className="font-bold">Period:</span> {activeImage.date_start} to {activeImage.date_end}
                </p>
              )}
              
              <div className="h-48 md:h-40 overflow-y-auto">
                <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  {activeImage?.description || heritageData.description || 'No description available for this timeline period.'}
                </p>
              </div>

              {/* Image Counter */}
              <div className="mt-6 flex items-center gap-2">
                <div className="h-0.5 w-12 bg-primary-base"></div>
                <span className="text-xs md:text-sm text-gray-500 font-medium">
                  {currentIndex + 1} / {totalImages}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={handlePrev}
              disabled={isTransitioning}
              className="px-6 py-3 bg-primary-base text-white rounded-lg hover:bg-accent-gold transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium text-sm md:text-base shadow-md hover:shadow-lg"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>
            <button
              onClick={handleNext}
              disabled={isTransitioning}
              className="px-6 py-3 bg-primary-base text-white rounded-lg hover:bg-accent-gold transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium text-sm md:text-base shadow-md hover:shadow-lg"
            >
              Next
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

HeritageTimeline.propTypes = {
  heritageData: PropTypes.shape({
    name: PropTypes.string,
    description: PropTypes.string,
    images: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.number,
        image: PropTypes.string,
        description: PropTypes.string,
        timeline_info: PropTypes.string,
        phase: PropTypes.string,
        date_start: PropTypes.string,
        date_end: PropTypes.string
      })
    )
  })
};

export default HeritageTimeline;
