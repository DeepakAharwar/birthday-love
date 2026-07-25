import { motion } from "framer-motion";
import "./index.css";

export default function Galaxy({ onNext }) {
  return (
    <div className="galaxy">

      <div className="galaxy-stars"></div>

      {/* Small Planets */}
      <div className="planet planet1"></div>
      <div className="planet planet2"></div>

      {/* Small Galaxy Icon */}
      
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Our Universe ❤️
      </motion.h1>

      {/* Description */}
      <motion.p
        className="subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Out of billions of stars...
        <br />
        I found my favorite one.
      </motion.p>

      {/* Glowing Star */}
     <motion.div
className="magic-star"
onClick={onNext}
>
⭐
</motion.div>

      <motion.p
        className="touch"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Touch The Star ✨
      </motion.p>

    </div>
  );
}