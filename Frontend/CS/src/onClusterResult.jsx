import React, { useState } from "react";
import axios from "axios";

function InputForm({ token, onClusterResult }) {
  const [jsonInput, setJsonInput] = useState(`[
  {"age": 25, "income": 50000},
  {"age": 45, "income": 90000}
]`);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const customers = JSON.parse(jsonInput);
      const res = await axios.post(
        "http://localhost:5000/cluster",
        { customers },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onClusterResult(res.data.labels);
      setError("");
    } catch {
      setError("Invalid JSON or server error");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "center" }}>
      <textarea
        rows={8}
        cols={50}
        value={jsonInput}
        onChange={(e) => setJsonInput(e.target.value)}
        style={{ fontFamily: "monospace", padding: "8px" }}
      />
      <br />
      <button type="submit" style={{ marginTop: "10px" }}>
        Cluster Customers
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default InputForm;
