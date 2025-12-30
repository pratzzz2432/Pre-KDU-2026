import { useState } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import "./index.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const deleteMovie = (id) => {
    setMovies(movies.filter((m) => m.id !== id));
  };

  const toggleWatched = (id) => {
    setMovies(
      movies.map((m) =>
        m.id === id ? { ...m, watched: !m.watched } : m
      )
    );
  };

  const clearAll = () => {
    setMovies([]);
  };

  const filteredMovies = movies.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>🎬 Movie Watchlist</h1>
      <p className="subtitle">Track movies you want to watch</p>

      <div className="hero">
  <SearchBar search={search} setSearch={setSearch} />
  <MovieForm addMovie={addMovie} />
</div>

      <div className="top-row">
        <p className="count">Movies in Watchlist: {movies.length}</p>
        {movies.length > 0 && (
          <button className="clear-btn" onClick={clearAll}>
            Clear All
          </button>
        )}
      </div>

      <MovieList
        movies={filteredMovies}
        deleteMovie={deleteMovie}
        toggleWatched={toggleWatched}
      />

      {movies.length === 0 && (
        <p className="message">
          Your watchlist is empty. Add your first movie!
        </p>
      )}

      {movies.length > 0 && filteredMovies.length === 0 && (
        <p className="message">
          No movies found. Try a different search!
        </p>
      )}
    </div>
  );
}

export default App;
