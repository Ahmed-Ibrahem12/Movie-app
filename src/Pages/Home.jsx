import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Rating, ThinStar } from "@smastrom/react-rating";
import { FavContext } from "../context/FavContext";
import AuthContext from "../context/AuthContext";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const Home = () => {
  const [movies, setMovies] = useState();
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true); // حالة التحميل

  const { addToFavList } = useContext(FavContext);
  const { token } = useContext(AuthContext);

  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true); // يبدأ تحميل
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNjk0MGJhOTFiYTczZWE4ODk2ODc2MGI5N2I2ODI3MiIsIm5iZiI6MTczMTk4MzAwMC4xNzgsInN1YiI6IjY3M2JmNjk4NzhmMGNkNDg5MTczODg1ZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KrTx_i_-b2cTcp3TZsHvhJwezFG8MSdNm_SQrxUMgP4",
      },
    };

    fetch(
      `https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=${page}`,
      options
    )
      .then((res) => res.json())
      .then((res) => {
        setMovies(res);
        setLoading(false); // خلص التحميل
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [page]);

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
    <div className="d-flex justify-content-center flex-column p-3">
      {/* Hero Slider */}
      <div className="w-100" style={{ height: "500px" }}>
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          className="h-100 w-100"
        >
          {movies?.results?.slice(0, 5).map((movie, i) => (
            <SwiperSlide key={i}>
              <div className="position-relative w-100 h-100">
                <img
                  src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`}
                  alt={movie.title}
                  className="w-100 h-100 object-fit-cover rounded-3"
                />
                <div
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-white text-center p-4"
                  style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                  <h1 className="fs-2 fw-bold mb-3">{movie.title}</h1>
                  <p className="mb-3" style={{ maxWidth: "700px" }}>
                    {movie.overview.slice(0, 120)}...
                  </p>
                  <button
                    className="btn btn-warning"
                    onClick={() => navigate(`/movie-details/${movie.id}`)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Movies Grid */}
      <div className="d-flex justify-content-center align-items-start flex-wrap gap-4 mt-5">
        {movies?.results?.map((m, i) => (
          <div
            key={i}
            className="rounded-3 bg-secondary text-white overflow-hidden card-move"
            style={{
              width: "300px",
              minHeight: "500px",
              display: "flex",
              flexDirection: "column",
              cursor: "pointer",
              transition: "0.3s",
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
                {m.title.length > 25 ? m.title.slice(0, 25) + "..." : m.title}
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
              {token && (
                <button
                  className="btn btn-warning w-100 mt-3"
                  onClick={() => addToFavList(m)}
                >
                  Add to Favorites
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination mx-auto my-5 align-items-center">
        <button
          className="btn btn-warning btn-sm fw-bold"
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1}
        >
          &laquo;
        </button>
        <span className="mx-3 font-monospace">{page}</span>
        <button
          className="btn btn-warning btn-sm fw-bold"
          onClick={() => setPage((prev) => prev + 1)}
        >
          &raquo;
        </button>
      </div>
    </div>
  );
};

export default Home;
