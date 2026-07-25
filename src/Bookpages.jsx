import { useState } from "react";
import { motion } from "framer-motion";
import "./index.css";
import photo1 from "./assets/photo1.png";
import photo2 from "./assets/photo2.png";
import photo3 from "./assets/photo3.png";
export default function BookPages({ onNext }) {
  const [page, setPage] = useState(1);

  return (
    <div className="memory">

      {page === 1 && (
        <motion.div
          className="book"
          initial={{ x: 150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <h1>❤️ The Day We Met ❤️</h1>

         <div className="photo">
  <img src={photo1} alt="Memory 1" />
</div>
          <p>
            The day I met you
            <br />
            my world became brighter.
          </p>

          <button onClick={() => setPage(2)}>
            Next →
          </button>
        </motion.div>
      )}

      {page === 2 && (
        <motion.div
          className="book"
          initial={{ x: 150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <h1>🌸 Our First Call 🌸</h1>

          <div className="photo">
  <img src={photo2} alt="Memory 2" />
</div>

          <p>
            Every conversation with you
            <br />
            became my favorite moment.
          </p>

          <button onClick={() => setPage(3)}>
            Next →
          </button>
        </motion.div>
      )}

      {page === 3 && (
        <motion.div
          className="book"
          initial={{ x: 150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <h1>💕 Our Best Memory 💕</h1>

          <div className="photo">
  <img src={photo3} alt="Memory 3" />
</div>
          <p>
            Every memory with you
            <br />
            is my favorite memory.
          </p>

          <button onClick={() => setPage(4)}>
            Next →
          </button>
        </motion.div>
      )}

      {page === 4 && (
        <motion.div
          className="book"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <h1>🎂 Happy Birthday ❤️</h1>

          <p>
            Thank you for making my life
            <br />
            beautiful every single day.
          </p>

          <button onClick={onNext}>
            Continue 💌
          </button>
        </motion.div>
      )}

    </div>
  );
}