import { motion } from "framer-motion";
import { useState } from "react";
import "./Birthday.css";

export default function Birthday({ onNext }) {
  const [cut, setCut] = useState(false);

  const cutCake = () => {
    setCut(true);

    setTimeout(() => {
      onNext();
    }, 3500);
  };

  return (
    <div className="birthday-container">

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🎉 Happy Birthday My Love ❤️
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .5 }}
      >
        Make a wish and cut the cake 🎂
      </motion.p>

      <div className="cake-area">

        {!cut && (
          <motion.div
            className="knife"
            animate={{ x: 260 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            🔪
          </motion.div>
        )}

        <div className="cake">

          <div className="candles">
            <span>🕯️</span>
            <span>🕯️</span>
            <span>🕯️</span>
          </div>

          <div className={`cake-left ${cut ? "split-left" : ""}`}></div>

          <div className={`cake-right ${cut ? "split-right" : ""}`}></div>

        </div>

      </div>

      {!cut ? (
        <button className="cake-btn" onClick={cutCake}>
          🎂 Cut the Cake
        </button>
      ) : (
        <motion.h2
          className="cut-text"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          🎉 Happy Birthday Mankuu❤️
        </motion.h2>
      )}

    </div>
  );
}