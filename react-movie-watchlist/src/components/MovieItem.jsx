function MovieItem({ movie, deleteMovie, toggleWatched }) {
  return (
    <li className="movie-item">
      <div>
        <strong
          style={{
            textDecoration: movie.watched ? "line-through" : "none",
          }}
        >
          {movie.name}
        </strong>
        <span className="rating"> ⭐ {movie.rating}</span>
      </div>

      <div className="actions">
        <button onClick={() => toggleWatched(movie.id)}>
          {movie.watched ? "Unwatch" : "Watched"}
        </button>
        <button onClick={() => deleteMovie(movie.id)}>❌</button>
      </div>
    </li>
  );
}

export default MovieItem;
