import { useState } from "react";
import {Search} from "lucide-react"; 
function SearchBar({ searchMovies }) {
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    if (search.trim()) {
      searchMovies(search);
    }
  };

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="🔎 Search Movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;