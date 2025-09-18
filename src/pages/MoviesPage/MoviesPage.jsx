import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "/src/utils/movies-api.js";
import MovieList from "../../components/MovieList/MovieList";
import css from "./MoviesPage.module.css";
import "/src/App.css";
import { BeatLoader } from "react-spinners";

const MoviesPage = () => {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";

  useEffect(() => {
    if (!query) {
      setMovies([]);
      return;
    }
    const fetchSearchMovie = async () => {
      setError(null);
      try {
        setMovies([]);
        setLoading(true);
        const data = await searchMovies(query);
        setMovies(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchSearchMovie();
  }, [query]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const newQuery = form.elements.query.value.trim();
    if (newQuery) {
      setSearchParams({ query: newQuery });
    } else {
      setSearchParams({});
      setMovies([]);
    }
    form.reset();
  };

  return (
    <div className={css.movieFormContainer}>
      <form className={css.movieForm} onSubmit={handleSubmit}>
        <input className={css.movieInput} type="text" name="query" />
        <button className={css.movieButton} type="submit">
          Search
        </button>
      </form>
      {loading && (
        <div className={css.movieLoading}>
          <BeatLoader size={25} />
        </div>
      )}
      {error && <div>{error}</div>}
      {movies.length > 0 && <MovieList movies={movies} />}
      {!loading && !error && movies.length === 0 && query && (
        <p className={css.noP}>No matches found.</p>
      )}
    </div>
  );
};

export default MoviesPage;
