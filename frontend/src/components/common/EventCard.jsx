import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  // Function to format the date nicely
  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  });

  return (
    <Link to={`/events/${event.slug}`} className="block">
      <div className="bg-white border border-parampara-border rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
        {/* Event image with fallback */}
        {event.image ? (
          <img 
            src={event.image} 
            alt={event.title} 
            className="w-full h-44 object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              const fallback = document.createElement('div');
              fallback.className = 'w-full h-44 flex items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark';
              fallback.innerHTML = `<span class="text-5xl">🎭</span>`;
              e.target.parentElement.appendChild(fallback);
            }}
          />
        ) : (
          <div className="w-full h-44 flex items-center justify-center bg-gradient-to-br from-primary-base to-primary-dark">
            <span className="text-5xl">🎭</span>
          </div>
        )}
        <div className="p-4 flex flex-col flex-grow">
          <p className="text-sm text-gray-500 mb-2">{formattedDate}</p>
          <h3 className="font-serif text-xl mb-2 text-gray-800">{event.title}</h3>
          <p className="text-sm text-parampara-olive leading-snug flex-grow">
            {event.short_description}
          </p>
          <div className="mt-4">
            {event.tags?.map((tag, index) => (
              <span key={index} className="inline-block bg-parampara-tag-bg text-parampara-olive text-xs px-3 py-1 rounded-full mr-2">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;