import { useState } from "react";
import "./Password.css";

export default function Password({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const checkPassword = () => {
    if (password === "Merijanu") {
      onUnlock();
    } else {
      setError("❤️ Wrong Password ❤️");
    }
  };

  return (
    <div className="password-container">

      <div className="password-box">

        <h1>❤️ Welcome My Love ❤️</h1>

        <p>
          This surprise is made only for you
        </p>

        <input
          type="password"
          placeholder="Enter Secret Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={checkPassword}>
          🔓 Unlock Our Story ❤️
        </button>

        {error && <span>{error}</span>}

      </div>

    </div>
  );
}