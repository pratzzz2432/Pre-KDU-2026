function MovieItem({ movie, deleteMovie, toggleWatched }) {
  return (
    <li className="movie-item">
      <strong className={movie.watched ? "watched" : ""}>
        {movie.name}
      </strong>

      <span className="rating">
        {"⭐".repeat(movie.rating)}
      </span>

      <div className="actions">
        <button onClick={() => toggleWatched(movie.id)}>
          {movie.watched ? "Unwatch" : "Watched"}
        </button>
        <button onClick={() => deleteMovie(movie.id)}>Delete</button>
      </div>
    </li>
  );
}

export default MovieItem;
