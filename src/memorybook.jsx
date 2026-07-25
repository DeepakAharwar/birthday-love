import { motion } from "framer-motion";
import "./index.css";

export default function MemoryBook({ onNext }) {
  return (
    <div className="book-page">

      <motion.div
        className="book"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1>📖</h1>

        <h2>OUR STORY ❤️</h2>

        <p>
          Every page of this book
          <br />
          holds one beautiful memory
          <br />
          of us.
        </p>

        <div className="memory-heart">
          ❤️
        </div>
<button
  className="book-btn"
  onClick={onNext}
>
  Open The Book ❤️
</button>

      </motion.div>

    </div>
  );
}