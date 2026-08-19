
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

          <h1>Happy Birthday Mankuu ❤️</h1>

          <h2>Mera Pyara Bachaa ❤️</h2>

          <h2>You Mean So Much To Me 🥺</h2>

          <p>You are my favourite person</p>

          <p>and my happiest feeling ❤️</p>

          <p>Always keep smiling Mankuu...</p>

          <p>I will always be there for you ❤️</p>

          <h2>Happy Birthday Meri Jaan ❤️</h2>

          <h3>Forever Yours ❤️</h3>

          <button
            onClick={() => window.location.reload()}
          >
            Replay Our Memories ❤️
          </button>

        </div>
      )}
    </div>
  );
}

