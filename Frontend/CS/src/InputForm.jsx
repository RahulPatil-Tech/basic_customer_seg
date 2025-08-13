import React, { useState } from "react";
import axios from "axios";

function InputForm({ token, onClusterResult }) {
  const [jsonInput, setJsonInput] = useState(`[
  {"age": 25, "income": 50000},
  {"age": 45, "income": 90000},
  {"age": 30, "income": 70000},
  {"age": 22, "income": 30000},
  {"age": 41, "income": 95000},
  {"age": 35, "income": 60000},
  {"age": 28, "income": 40000}
]`);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const customers = JSON.parse(jsonInput);
      const response = await axios.post(
        "http://localhost:5000/cluster",
        { customers },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onClusterResult(response.data.labels);
      setError(null);
    } catch (err) {
      setError("Invalid JSON or server error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        backdropFilter: "blur(12px)",
        background: "rgba(255, 255, 255, 0.15)",
        padding: "25px",
        borderRadius: "16px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        color: "#000",
      }}
    >
      <h3 style={{ margin: 0, fontWeight: 700 }}> Enter Customer Data (JSON)</h3>
      <textarea
        rows={8}
        value={jsonInput}
        onChange={(e) => setJsonInput(e.target.value)}
        style={{
          fontFamily: "monospace",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid rgba(255,255,255,0.3)",
          outline: "none",
          background: "rgba(255,255,255,0.1)",
          color: "#000",
          resize: "vertical",
        }}
      />
      {error && <p style={{ color: "#ff4d4f", fontWeight: "600" }}>{error}</p>}
      <button
        type="submit"
        style={{
          backgroundColor: "#4f46e5",
          color: "white",
          padding: "12px",
          borderRadius: "8px",
          fontWeight: "600",
          border: "none",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#4338ca")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#4f46e5")}
      >
        Cluster Customers
      </button>
    </form>
  );
}

export default InputForm;
