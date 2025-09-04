import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FavContext } from "../context/FavContext";
import AuthContext from "../context/AuthContext";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToFavList } = useContext(FavContext);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    setLoading(true);
    axios
      .get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=16940ba91ba73ea88968760b97b68272`
      )
      .then((res) => {
        setMovie(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="col-12 row mb-5 px-2">
      <div className="col-12 col-lg-3 p-3 d-flex justify-content-center justify-content-lg-start">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}
          className="rounded-4 w-100 ms-4 ms-md-0"
          style={{ maxWidth: "400px" }}
          alt={movie?.title}
        />
      </div>
      <div className="col-lg-8 d-flex flex-column align-items-center align-items-lg-start p-3 fst-italic">
        <h1>{movie?.title}</h1>
        <p className="text-secondary">{movie?.release_date}</p>

        <p className="mt-3 text-center text-lg-start">{movie?.overview}</p>
        <div className="mt-1 d-flex gap-2 flex-wrap align-items-center">
          <strong>Genres:</strong>
          {movie?.genres?.map((p, i) => (
            <p key={i} className=" text-secondary px-3 align-items-center m-0">
              {p.name}
            </p>
          ))}
        </div>
        <div className="d-flex gap-5 mt-3 ">
          <p className="text-secondary">
            <strong className="text-dark">Duration:</strong> {movie?.runtime}{" "}
            min
          </p>
          <p className="text-secondary">
            <strong className="text-dark">Languages:</strong>{" "}
            {movie?.original_language}
          </p>
        </div>
        <p className="text-secondary mb-4">
          <strong className="text-dark">Rate:</strong> {movie?.vote_average}
        </p>
        {token && (
          <button
            className="btn btn-warning fst-italic mt-2"
            onClick={() => addToFavList(movie)}
          >
            Add to Favorites
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
