import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieReviews } from "../../utils/movies-api";

import "/src/App.css"
import css from "./MovieReviews.module.css"

const MovieReviews = () => {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMovieReviews = async () => {
      try {
        setLoading(true);
        const data = await getMovieReviews(movieId);
        setReviews(data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieReviews();
  }, [movieId]);

  if (!reviews) {
    return <div>Reviews not found</div>;
  }
  return (
    <div className="container">
      {loading && <div>Loading...</div>}
      {error && <div>{error}</div>}
      <div className={css.movieReviewsContainer}>
        <ul className={css.movieReviewsList}>
          {reviews.map((review) => (
            <li className={css.movieReviewsListItem} key={review.id}>
              <p><b>Author: </b>{review.author}</p>
              <p>{review.content}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MovieReviews;
