import axios from "axios";

const API_KEY = "bca6557ef64423ebe36f13a6f80e4fa5";

const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiY2E2NTU3ZWY2NDQyM2ViZTM2ZjEzYTZmODBlNGZhNSIsIm5iZiI6MTc1MzczMzY5NS45MzEsInN1YiI6IjY4ODdkYTNmYjc1NmEyZjU3ZDUyYjVmYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ESi2w1l0IJ7sgEThu07gRpehq6E5Rh3usxQPxHOoWK4";

axios.defaults.baseURL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const options = {
  headers: { Authorization: `Bearer ${ACCESS_TOKEN}` },
};

//Trending Movies
export const getTrendingMovies = async () => {
  try {
    const response = await axios.get(`/trending/movie/day`, options);
    return response.data.results;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

//Search Movies
export const searchMovies = async (query) => {
  try {
    const response = await axios.get("/search/movie", {
      ...options,
      params: { query: query },
    });
    return response.data.results;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

//Movie Details
export const getMovieDetails = async (movieId) => {
  try {
    const response = await axios.get(`/movie/${movieId}`, options);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

//Movie Credits
export const getMovieCast = async (movieId) => {
  try {
    const response = await axios.get(`/movie/${movieId}/credits`, options);
    return response.data.cast;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

//Movie Reviews
export const getMovieReviews = async (movieId) => {
  try {
    const response = await axios.get(`/movie/${movieId}/reviews`, options);
    return response.data.results;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

//Image Path
export const getImagePath = (path) => {
  if (!path) {
    return null;
  }
  return `${IMAGE_BASE_URL}${path}`;
};
