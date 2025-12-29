import { useState } from "react";

function MovieForm({ addMovie }) {
  const [name, setName] = useState("");

  const handleAdd = () => {
    if (!name.trim()) {
      alert("Movie name cannot be empty");
      return;
    }

    addMovie({
      id: Date.now(),
      name: name,
    });

    setName("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter movie name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "8px", width: "70%" }}
      />
      <button onClick={handleAdd} style={{ padding: "8px 12px", marginLeft: "8px" }}>
        Add
      </button>
    </div>
  );
}

export default MovieForm;
