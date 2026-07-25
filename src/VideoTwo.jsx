import { motion } from "framer-motion";
import video2 from "./assets/video2.mp4";

export default function VideoTwo({ onNext }) {
  return (
    <div className="video-container">

      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        ❤️ One More Special Memory ❤️
      </motion.h1>

      <motion.video
        controls
        autoPlay
        className="video-player"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <source src={video2} type="video/mp4" />
      </motion.video>
<button
  type="button"
  onClick={() => {
    onNext();
  }}
>
  Read My Letter 💌
</button>
    </div>
  );
}