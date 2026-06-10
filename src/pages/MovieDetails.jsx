import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetchMovie();
  }, []);

  const fetchMovie = async () => {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=8ae9e544&i=${id}`
    );

    const data = await response.json();
    setMovie(data);
  };

  if (!movie) {
    return <h2 style={{color:"white",textAlign:"center",marginTop:"10vh"}}>Loading...<span className="fa fa-spinner fa-spin"></span></h2>;
  }

  return (
    <div className="details-container">
      <Link to="/" className="back-btn">
        ← Back
      </Link>
      

      <div className="details-card">
        <img
          src={movie.Poster}
          alt={movie.Title}
        />

        <div className="details-content">
          <h1>{movie.Title}</h1>

          <p>
            <strong>Year:</strong> {movie.Year}
          </p>

          <p>
            <strong>Genre:</strong> {movie.Genre}
          </p>

          <p>
            <strong>Director:</strong> {movie.Director}
          </p>

          <p>
            <strong>Actors:</strong> {movie.Actors}
          </p>

          <p>
            <strong>IMDb Rating:</strong> {movie.imdbRating}
          </p>

          <p>
            <strong>Plot:</strong> {movie.Plot}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;