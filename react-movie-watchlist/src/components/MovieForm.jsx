import { useState } from "react";

function MovieForm({ addMovie }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("1");

  const handleAdd = () => {
    if (!name.trim()) {
      alert("Movie name cannot be empty");
      return;
    }

    addMovie({
      id: Date.now(),
      name,
      watched: false,
      rating: Number(rating),
    });

    setName("");
    setRating("1");
  };

  return (
    <div className="form">
      <input
        type="text"
        placeholder="Add a movie you want to watch..."

        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        <option value="1">⭐ 1</option>
        <option value="2">⭐ 2</option>
        <option value="3">⭐ 3</option>
        <option value="4">⭐ 4</option>
        <option value="5">⭐ 5</option>
      </select>

      <button onClick={handleAdd}>Add to Watchlist</button>
    </div>
  );
}

export default MovieForm;
