import { motion } from "framer-motion";
import video1 from "./assets/video1.mp4";

export default function VideoScreen({ onNext }) {
  return (
    <div className="video-screen">

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        ❤️ A Beautiful Memory ❤️
      </motion.h1>

      <motion.video
        className="video-player"
        controls
        playsInline
        preload="auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <source src={video1} type="video/mp4" />
      </motion.video>

      <motion.button
        className="next-btn"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
      >
        Next ❤️
      </motion.button>

    </div>
  );
}