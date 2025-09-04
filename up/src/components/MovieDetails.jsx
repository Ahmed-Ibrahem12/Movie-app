import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import StarRatings from "react-star-ratings";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=16940ba91ba73ea88968760b97b68272`
      )
      .then((res) => setMovie(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  console.log(movie);

  return (
    <div style={{ height: "100px" }} className="col-12 row">
      <div className="col-12 col-lg-3 p-3 d-flex justify-content-center justify-content-lg-start">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}
          className="rounded-4 w-100"
          style={{ maxWidth: "400px" }}
          alt={movie?.title}
        />
      </div>
      <div className="col-lg-8 d-flex flex-column align-items-center align-items-lg-start p-3">
        <h1>{movie?.title}</h1>
        <p className="text-secondary">{movie?.release_date}</p>

        <p className="mt-3 text-center text-lg-start">{movie?.overview}</p>
        <div className="mt-1 d-flex gap-3">
          {movie?.genres.map((p, i) => (
            <p key={i} className="p-1 bg-warning text px-3 rounded-3 ">
              {p.name}
            </p>
          ))}
        </div>
        <div className="d-flex gap-5 mt-3">
          <p>
            <strong>Duration:</strong> {movie?.runtime} min
          </p>
          <p>
            <strong>Languages:</strong> {movie?.original_language}
          </p>
        </div>
        <p>
          <strong>Rate:</strong> {movie?.vote_average}
        </p>
      </div>
    </div>
  );
};

export default MovieDetails;
