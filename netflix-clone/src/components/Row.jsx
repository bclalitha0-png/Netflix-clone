import React, { useState, useEffect, useRef } from 'react';
import { getImageUrl } from '../services/tmdb';

/**
 * Row Component
 * A reusable component that displays a horizontal scrollable row of movie posters
 * 
 * @param {string} title - The title of the row (e.g., "Trending", "Top Rated")
 * @param {Array} movies - Array of movie objects to display
 */
function Row({ title, movies }) {
  // State to track if user is hovering over the row
  const [isHovered, setIsHovered] = useState(false);
  
  // Reference to the row container for scroll functionality
  const rowRef = useRef(null);

  // Handler for scrolling left
  const handleScrollLeft = () => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  // Handler for scrolling right
  const handleScrollRight = () => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div 
      className="row"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Row Title */}
      <h2 className="row__title">{title}</h2>

      {/* Left Scroll Button - appears on hover */}
      {isHovered && (
        <div className="row__scroll row__scroll--left" onClick={handleScrollLeft}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </div>
      )}

      {/* Right Scroll Button - appears on hover */}
      {isHovered && (
        <div className="row__scroll row__scroll--right" onClick={handleScrollRight}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </div>
      )}

      {/* Movies Container - horizontal scrollable */}
      <div className="row__posters" ref={rowRef}>
        {movies && movies.map((movie) => (
          // Individual Movie Card
          <div key={movie.id} className="row__posterContainer">
            <img
              className="row__poster"
              src={getImageUrl(movie.poster_path, 'w500')}
              alt={movie.title || movie.name}
            />
            
            {/* Movie Info Overlay - appears on hover */}
            <div className="row__posterInfo">
              <h3 className="row__posterTitle">
                {movie.title || movie.name || movie.original_name}
              </h3>
              <div className="row__posterMeta">
                <span>{movie.vote_average?.toFixed(1)} ★</span>
                <span>{movie.release_date?.split('-')[0] || 'N/A'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Export the Row component
export default Row;
