import { useEffect, useState } from "react";
import "./FinalPhoto.css";
import photo15 from "./assets/photo15.png";



export default function FinalPhoto() {

  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="final-container">

      <img
  src={photo15}
  alt="Our Memory"
  className="final-photo"
/>
      {showMessage && (
        <div className="overlay">

          <h1>Thank You For Being</h1>

          <h2>The Most Beautiful Part</h2>

          <h2>Of My Life ❤️</h2>

          <p>Every moment with you</p>

          <p>is a memory I'll cherish forever.</p>

          <p>No matter what happens...</p>

          <p>I will always choose you ❤️</p>

          <h2>Happy Birthday Meri Jaan ❤️</h2>

          <h3>Forever Yours ❤️</h3>

          <button
            onClick={() => window.location.reload()}
          >
            Replay Our Story ❤️
          </button>

        </div>
      )}

    </div>
  );
}