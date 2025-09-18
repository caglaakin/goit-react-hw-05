import { Link, useLocation } from "react-router-dom";
import { getImagePath } from "../../utils/movies-api";
import css from "./MovieList.module.css"
import clsx from "clsx";

const MovieList = ({ movies }) => {
  const location = useLocation();

  if (!movies || movies.length === 0) {
    return <p>No movies found.</p>;
  }
  return (
    <div className={clsx(css.movieListContainer, "container")}>
      
      <ul className={css.movieList}>
        {movies.map((movie) => {
          return (
            <li key={movie.id} className={css.movieListItem}>
              <Link className={css.movieLink} to={`/movies/${movie.id}`} state={{ from: location }}>
                <img
                  className={css.movieImage}
                  src={getImagePath(movie.poster_path)}
                  alt={movie.title}
                />
                <p>{movie.title}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default MovieList;
