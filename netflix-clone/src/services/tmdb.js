import axios from 'axios';

/**
 * TMDB API Service
 * This file handles all API calls to The Movie Database (TMDB)
 * 
 * To use this API, you need to get a free API key from:
 * https://www.themoviedb.org/settings/api
 * 
 * Replace the API_KEY below with your own key
 */

// Your TMDB API key - Replace with your own key from https://www.themoviedb.org/
const API_KEY = '2dca580c2a14b55200e784d157207b4d';

// Base URL for TMDB API
const BASE_URL = 'https://api.themoviedb.org/3';

// Create axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US'
  }
});

/**
 * Get trending movies for the day
 * @returns {Promise} Promise containing trending movies data
 */
export const fetchTrendingMovies = async () => {
  try {
    const response = await api.get('/trending/movie/day');
    return response.data.results;
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return [];
  }
};

/**
 * Get top rated movies
 * @returns {Promise} Promise containing top rated movies data
 */
export const fetchTopRatedMovies = async () => {
  try {
    const response = await api.get('/movie/top_rated');
    return response.data.results;
  } catch (error) {
    console.error('Error fetching top rated movies:', error);
    return [];
  }
};

/**
 * Get action movies
 * @returns {Promise} Promise containing action movies data
 */
export const fetchActionMovies = async () => {
  try {
    const response = await api.get('/discover/movie', {
      params: {
        with_genres: 28 // Action genre ID
      }
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching action movies:', error);
    return [];
  }
};

/**
 * Get comedy movies
 * @returns {Promise} Promise containing comedy movies data
 */
export const fetchComedyMovies = async () => {
  try {
    const response = await api.get('/discover/movie', {
      params: {
        with_genres: 35 // Comedy genre ID
      }
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching comedy movies:', error);
    return [];
  }
};

/**
 * Get a random movie from trending for the banner
 * @returns {Promise} Promise containing a single movie object
 */
export const fetchRandomTrendingMovie = async () => {
  try {
    const movies = await fetchTrendingMovies();
    if (movies && movies.length > 0) {
      // Get a random index
      const randomIndex = Math.floor(Math.random() * movies.length);
      return movies[randomIndex];
    }
    return null;
  } catch (error) {
    console.error('Error fetching random movie:', error);
    return null;
  }
};

/**
 * Get full URL for movie poster image
 * @param {string} path - The poster path from TMDB
 * @returns {string} Full image URL
 */
export const getImageUrl = (path, size = 'original') => {
  if (!path) return '';
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

// Export default api instance
export default api;
