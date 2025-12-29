import { useState } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const deleteMovie = (id) => {
    setMovies(movies.filter((m) => m.id !== id));
  };

  const filteredMovies = movies.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>🎬 Movie Watchlist</h1>

      <SearchBar search={search} setSearch={setSearch} />
      <MovieForm addMovie={addMovie} />

      <p>Movies in Watchlist: {movies.length}</p>

      <MovieList movies={filteredMovies} deleteMovie={deleteMovie} />

      {movies.length === 0 && (
        <p>Your watchlist is empty. Add your first movie!</p>
      )}

      {movies.length > 0 && filteredMovies.length === 0 && (
        <p>No movies found. Try a different search!</p>
      )}
    </div>
  );
}

export default App;
