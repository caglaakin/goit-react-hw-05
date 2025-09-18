import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useParams,
} from "react-router-dom";
import { getImagePath, getMovieDetails } from "../../utils/movies-api";
import css from "./MovieDetailsPage.module.css"
import "/src/App.css"
import clsx from "clsx";

const MovieDetailsPage = () => {
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { movieId } = useParams();
  const location = useLocation();

  const backLinkRef = useRef(location.state?.from ?? "/movies");

  const buildLinkClass = ({isActive}) => { 
    return clsx(css.link, isActive && css.active);
  };

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setError(null);
      try {
        setLoading(true);
        const data = await getMovieDetails(movieId);
        setMovie(data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieDetails();
  }, [movieId]);

  function formatDate(releaseDate) {
    if (!releaseDate) {
      return "";
    }
    const date = new Date(releaseDate);
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();

    return `${day}.${month}.${year}`;
  }


  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!movie) {
    return <div>Not Found.</div>;
  }
  return (
    <div className="container">
      <Link className={css.backButton} to={backLinkRef.current}>← Go Back</Link>
      <div className={css.movieInfoContainer}>
        <div>
          <img
            className={css.movieImage}
            src={getImagePath(movie.poster_path)}
            alt={movie.title}
          />
        </div>

        <div className={css.movieInfo}>
          <h2>{movie.title}</h2>
          <p>
            <b>User Score: </b>
            {Math.round((movie.vote_average / 10) * 100)}%
          </p>
          <p>
            <b>Overview</b>
            <br />
            {movie.overview}
          </p>
          <p>
            <b>Genres: </b>
            {movie.genres && movie.genres.map((genre) => genre.name).join(", ")}
          </p>
          <p>
            <b>Release Date: </b>
            {formatDate(movie.release_date)}
          </p>
        </div>
      </div>
      <hr></hr>
      <div className={css.movieDetails}>
        <p>Additional information</p>
        <ul>
          <li>
            <NavLink to="cast" className={buildLinkClass}>
              Cast
            </NavLink>
          </li>
          <li>
            <NavLink to="reviews" className={buildLinkClass}>
              Reviews
            </NavLink>
          </li>
        </ul>
        <Outlet />
      </div>
    </div>
  );
};

export default MovieDetailsPage;
