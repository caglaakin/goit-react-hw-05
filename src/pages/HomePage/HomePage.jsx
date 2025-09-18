import { useEffect, useState } from "react";
import { getTrendingMovies } from "/src/utils/movies-api.js";

import MovieList from "/src/components/MovieList/MovieList";
import "/src/App.css";

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      setError(null);
      try {
        setLoading(true);
        const data = await getTrendingMovies();
        setMovies(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrendingMovies();
  }, []);

  return (
    <div className="container">
      <h2>Trending Movies</h2>
      {loading && <div>Movies Loading...</div>}
      {error && <div>{error.message}</div>}

      {movies.length > 0 && <MovieList movies={movies} />}
    </div>
  );
};

export default HomePage;