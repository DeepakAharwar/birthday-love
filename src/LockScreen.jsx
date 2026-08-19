import { motion } from "framer-motion";
import "./index.css";

export default function LockScreen({ onUnlock }) {
  return (
    <div className="lock-screen">

      <div className="lock-overlay"></div>

      <div className="lock-wallpaper"></div>

      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        12:00
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Wednesday • Happy Birthday ❤️
      </motion.p>

      <motion.h2
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6 }}
      >
        💖 Babuu 💖
      </motion.h2>

      <motion.div
        className="notification"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        💌 Someone made something special for you...
      </motion.div>

     <motion.button
  className="unlock-btn"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onClick={onUnlock}
>
  🔓 Swipe To Unlock
</motion.button>
    </div>
  );
}