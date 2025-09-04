const About = () => {
  return (
    <div className="vh-100 d-flex align-items-center justify-content-center ">
      <div className="container py-5 bg-dark rounded-4 ">
        <div className="row d-flex align-items-center justify-content-center">
          <div className="col-12 col-lg-7 text-center text-lg-start text-white">
            <h1 className="fw-bold text-warning mb-3">About Us</h1>
            <p className="lead">
              Welcome to <span className="fw-bold text-warning">MovieApp</span>,
              your ultimate destination for discovering the latest movies,
              ratings, and detailed information about your favorite films.
            </p>
            <p>
              We aim to provide movie lovers with an easy and modern platform to
              browse what’s trending in cinema, check reviews, and save
              favorites for later. Our app is powered by{" "}
              <span className="fw-bold text-warning">
                The Movie Database (TMDB)
              </span>
              , ensuring fresh and updated content.
            </p>
            <p>
              Whether you're a casual viewer or a hardcore film enthusiast,{" "}
              <span className="fw-bold text-warning">MovieApp</span> is built to
              give you the best user experience with speed, simplicity, and
              style.
            </p>
            <button className="btn btn-warning fw-bold mt-3">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
