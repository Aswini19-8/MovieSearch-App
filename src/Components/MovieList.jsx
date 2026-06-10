import MovieCard from "./MovieCard";
import NotFound from "./NotFound";
function MovieList({ movies,loading }) {
  if(loading){
    return <h1 style={{color:"white",textAlign:"center"}}>Loading...<span className="fa fa-spinner fa-spin"></span></h1>
  }
  
  return (
    <div className="movie-grid">
      
       {
          movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
        />
      ))}
    </div>
  );
}

export default MovieList;