import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Row from './components/Row';
import { 
  fetchTrendingMovies, 
  fetchTopRatedMovies, 
  fetchActionMovies, 
  fetchComedyMovies 
} from './services/tmdb';

/**
 * App Component
 * Main component that brings together Navbar, Banner, and all Row components
 * Fetches movie data from TMDB API
 */
function App() {
  // State for storing movie data for each category
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);

  // State to track loading status
  const [loading, setLoading] = useState(true);

  // Fetch all movie data when component mounts
  useEffect(() => {
    const fetchAllData = async () => {
      // Fetch all categories in parallel
      const [trending, topRated, action, comedy] = await Promise.all([
        fetchTrendingMovies(),
        fetchTopRatedMovies(),
        fetchActionMovies(),
        fetchComedyMovies()
      ]);

      // Update state with fetched data
      setTrendingMovies(trending);
      setTopRatedMovies(topRated);
      setActionMovies(action);
      setComedyMovies(comedy);
      
      // Set loading to false
      setLoading(false);
    };

    fetchAllData();
  }, []);

  // Show loading indicator while data is being fetched
  if (loading) {
    return (
      <div className="app">
        <Navbar />
        <div className="loading">
          <div className="loading__spinner"></div>
          <p>Loading Netflix...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Navbar Component */}
      <Navbar />

      {/* Banner Component - shows random trending movie */}
      <Banner />

      {/* Movie Rows - horizontal scrollable lists */}
      <div className="rows">
        {/* Trending Movies Row */}
        <Row 
          title="Trending Now" 
          movies={trendingMovies} 
        />

        {/* Top Rated Movies Row */}
        <Row 
          title="Top Rated" 
          movies={topRatedMovies} 
        />

        {/* Action Movies Row */}
        <Row 
          title="Action Movies" 
          movies={actionMovies} 
        />

        {/* Comedy Movies Row */}
        <Row 
          title="Comedy Movies" 
          movies={comedyMovies} 
        />
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>Built with React + Vite | Data from TMDB</p>
      </footer>
    </div>
  );
}

// Export the App component
export default App;
