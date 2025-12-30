import MovieItem from "./MovieItem";

function MovieList({ movies, deleteMovie }) {
  return (
    <ul style={{ padding: 0 }}>
      {movies.map((movie) => (
        <MovieItem
          key={movie.id}
          movie={movie}
          deleteMovie={deleteMovie}
        />
      ))}
    </ul>
  );
}

export default MovieList;
