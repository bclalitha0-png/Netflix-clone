import React, { useState, useEffect } from 'react';
import { fetchRandomTrendingMovie, getImageUrl } from '../services/tmdb';

/**
 * Banner Component
 * Displays a hero banner with a random trending movie
 * Shows the movie backdrop, title, and description
 */
function Banner() {
  // State to store the featured movie
  const [movie, setMovie] = useState(null);

  // State to track if data is loading
  const [loading, setLoading] = useState(true);

  // Fetch a random trending movie when component mounts
  useEffect(() => {
    const fetchMovie = async () => {
      const randomMovie = await fetchRandomTrendingMovie();
      setMovie(randomMovie);
      setLoading(false);
    };

    fetchMovie();
  }, []);

  // Function to truncate text to a specified length
  const truncate = (str, n) => {
    // If no string, return empty
    if (!str) return '';
    // Use substring to cut text at n characters and add '...'
    return str.length > n ? str.substring(0, n - 1) + '...' : str;
  };

  // Show loading state
  if (loading) {
    return <div className="banner banner--loading"></div>;
  }

  // If no movie available, don't render banner
  if (!movie) {
    return null;
  }

  return (
    <div 
      className="banner"
      style={{
        // Set background image using the movie's backdrop
        backgroundImage: `url(${getImageUrl(movie.backdrop_path, 'original')})`
      }}
    >
      <div className="banner__contents">
        {/* Movie Title */}
        <h1 className="banner__title">
          {movie.title || movie.name || movie.original_name}
        </h1>

        {/* Action Buttons */}
        <div className="banner__buttons">
          <button className="banner__button">Play</button>
          <button className="banner__button">My List</button>
        </div>

        {/* Movie Description - truncated to 150 characters */}
        <h1 className="banner__description">
          {truncate(movie.overview, 150)}
        </h1>
      </div>

      {/* Fade effect at the bottom of the banner */}
      <div className="banner--fadeBottom"></div>
    </div>
  );
}

// Export the Banner component
export default Banner;
