import React, { useState } from "react";
import Login from "./Login";
import InputForm from "./InputForm";
import ChartComponent from "./ChartComponent";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [labels, setLabels] = useState([]);

  const handleLogin = (jwt) => {
    localStorage.setItem("token", jwt);
    setToken(jwt);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setLabels([]);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {!token ? (
        <Login onLogin={handleLogin} />
      ) : (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
            <h2>Customer Clustering Dashboard</h2>
            <button onClick={handleLogout}>Logout</button>
          </div>

          <InputForm token={token} onClusterResult={(labels) => setLabels(labels)} />
          {labels.length > 0 && <ChartComponent labels={labels} />}
        </>
      )}
    </div>
  );
}

export default App;
