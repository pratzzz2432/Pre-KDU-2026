function MovieItem({ movie, deleteMovie }) {
  return (
    <li className="movie-item">
      <span>{movie.name}</span>
      <button onClick={() => deleteMovie(movie.id)}>❌</button>
    </li>
  );
}

export default MovieItem;
