import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getImagePath, getMovieCast } from "../../utils/movies-api";
import css from "./MovieCast.module.css";
import "/src/App.css";

const MovieCast = () => {
  const { movieId } = useParams();
  const [cast, setCast] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMovieCast = async () => {
      try {
        setLoading(true);
        const data = await getMovieCast(movieId);
        setCast(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieCast();
  }, [movieId]);

  if (!cast) {
    return <div>Not found.</div>;
  }

  return (
    <div className="container">
      <div className={css.movieCastContainer}>
        {loading && <div>Loading...</div>}
        {error && <div>Not found.</div>}
        <ul className={css.movieCastList}>
          {cast.map((actor) => (
            <li key={actor.id} className={css.movieCastListItem}>
              <img
                className={css.movieImage}
                src={getImagePath(actor.profile_path)}
                alt={actor.name}
              />
              <p>{actor.name}</p>
              <p>Character:</p>
              <p>{actor.character}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MovieCast;
