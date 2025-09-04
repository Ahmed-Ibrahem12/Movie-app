import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Movies = () => {
  const [movies, setMovies] = useState();
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get(
        "https://api.themoviedb.org/3/movie/popular?api_key=16940ba91ba73ea88968760b97b68272"
      )
      .then((res) => setMovies(res.data))
      .catch((res) => console.log(res.err));
  }, []);
  console.log(movies);

  return (
    <div className="d-flex justify-content-center flex-column p-3">
      <div
        style={{ background: "rgb(213 213 213)", height: "200px" }}
        className="w-100 rounded-4 d-flex justify-content-center align-items-start flex-column p-4 mt-2 mb-5 container-md"
      >
        <h2 className="">Welcome to our movies app</h2>
        <p className="text-secondary">
          millions of movies , Tv Shows and people to discover, Explore Now.
        </p>
        <div className="w-100 d-flex align-items-center gap-3">
          <input
            type="text"
            className="rounded-3 w-75 p-2 border-0"
            placeholder="Search Here"
          />
          <button className="btn btn-warning px-4">Search</button>
        </div>
      </div>
      <div className="d-flex justify-content-center align-items-start flex-wrap gap-4">
        {movies?.results?.map((m, i) => (
          <div
            key={i}
            className="rounded-3 bg-secondary text-white overflow-hidden"
            style={{
              width: "300px",
              minHeight: "500px",
              display: "flex",
              flexDirection: "column",
              cursor: "pointer",
            }}
            onClick={() => navigate(`/movie-details/${m.id}`)}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${m.poster_path}`}
              width="100%"
              height="450px"
              className="rounded-top-3 object-fit-cover"
              alt={m.title}
            />
            <div className="p-3" style={{ flexGrow: 1 }}>
              <p
                className="fw-bold mb-2"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {m.title}
              </p>
              <p className="mb-0">{m.release_date}</p>
              <p className="mb-0">
                <strong>Rate:</strong> {m.vote_average.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movies;
