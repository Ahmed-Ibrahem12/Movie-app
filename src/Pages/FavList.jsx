import React, { useContext } from "react";
import { FavContext } from "../context/FavContext";
import { Rating, ThinStar } from "@smastrom/react-rating";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./../context/AuthContext";

const FavList = () => {
  const { favFilm, removeFromList } = useContext(FavContext);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div>
      {token ? (
        <div
          className={
            favFilm.length === 0
              ? "text-center vh-100 d-flex justify-content-center align-items-center my-auto"
              : "d-flex flex-column align-items-center"
          }
        >
          {favFilm.length === 0 ? (
            <div className="d-flex flex-column align-items-center gap-2">
              <p className="text-center text-warning-emphasis fs-2 fw-bold">
                No favorite movies added yet ...
              </p>
              <button className="btn btn-warning" onClick={() => navigate("/")}>
                Add Favorites
              </button>
            </div>
          ) : (
            <div className="">
              <h1 className="mt-5 fw-bold text-warning fst-italic text-center">
                Favourites Movies
              </h1>
              <div className="d-flex justify-content-center align-items-start flex-wrap gap-4 my-5">
                {favFilm?.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-3 bg-secondary text-white overflow-hidden card-move"
                    style={{
                      width: "300px",
                      minHeight: "500px",
                      display: "flex",
                      flexDirection: "column",
                      cursor: "pointer",
                      transition: " 0.3s",
                    }}
                  >
                    <img
                      src={`https://image.tmdb.org/t/p/w500${m.poster_path}`}
                      width="100%"
                      height="450px"
                      className="rounded-top-3 object-fit-cover"
                      alt={m.title}
                      onClick={() => navigate(`/movie-details/${m.id}`)}
                    />
                    <div className="p-3 text-center" style={{ flexGrow: 1 }}>
                      <p className="fw-bold mb-2 fst-italic">
                        {m.title.length > 25
                          ? m.title.slice(0, 25) + "..."
                          : m.title}
                      </p>
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <p className="mb-0 fw-bold">Date: </p>
                        <p className="mb-0">{m.release_date}</p>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <p className="mb-0">
                          <strong>Rate:</strong> {m.vote_average.toFixed(2)}
                        </p>
                        <Rating
                          style={{ maxWidth: 120 }}
                          value={m.vote_average ? m.vote_average / 2 : 0}
                          readOnly
                          itemStyles={{
                            itemShapes: ThinStar,
                            activeFillColor: "gold",
                            inactiveFillColor: "#ddd",
                          }}
                        />
                      </div>
                      <button
                        className="btn btn-warning w-100 mt-3"
                        onClick={() => removeFromList(m.id)}
                      >
                        Remove from Favorites
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center vh-100 d-flex justify-content-center align-items-center my-auto">
          <h1 className="text-center text-warning fst-italic">
            Please log in to see your favorite films.
          </h1>
        </div>
      )}
    </div>
  );
};

export default FavList;
