function MovieItem({ movie, deleteMovie }) {
  return (
    <li
      style={{
        listStyle: "none",
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "8px",
      }}
    >
      <span>{movie.name}</span>
      <button onClick={() => deleteMovie(movie.id)}>❌</button>
    </li>
  );
}

export default MovieItem;
