import { useEffect, useState } from "react";
import SearchBar from "../Components/SearchBar";
import MovieList from "../Components/MovieList";
import { Clapperboard} from "lucide-react"; 
function Home() {
  const [movies, setMovies] = useState([]);
  const [loading,setLoading]=useState(false);
  const [success,setSuccess]=useState("");
  const[err,setErr]=useState("");
  
  const searchMovies = async (movieName) => {
    setLoading(true);
    setSuccess("");
    setErr("");
        try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=8ae9e544&s=${movieName}`
      );

      const data = await response.json();

      if (data.Search) {
        setMovies(data.Search);
        setSuccess(`${data.Search.length} movies Found`);
      } else {
        setMovies([]);
        setErr(movieName +" "+"  Movie Not Found");
      }
    } catch (error) {
      console.log(error);
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 className="title"><Clapperboard size={48}/> Movie Search App</h1>

      <SearchBar searchMovies={searchMovies} />
 
 {
 err && (
  <h2 style={{color:"red",textAlign:"center"}}>{err}</h2>
 )
 }
 {
  success && (
    <h2 style={{color:"green",textAlign:"end"}}>{success}</h2>
  )
 }
      <MovieList movies={movies} loading={loading} />
     
    </div>
  );
}

export default Home;