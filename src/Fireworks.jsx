import { useEffect } from "react";
import Confetti from "react-confetti";
import { motion } from "framer-motion";
import "./Fireworks.css";

export default function Fireworks({ onNext }) {

  useEffect(() => {
    const timer = setTimeout(() => {
      onNext();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div className="fireworks-container">

      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        recycle={true}
        numberOfPieces={250}
      />

      <motion.h1
        className="fire-title"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      >
        🎆 Happy Birthday My Love ❤️
      </motion.h1>

      <div className="fireworks">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

    </div>
  );
}