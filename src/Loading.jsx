import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="loading-screen">

      <div className="loading-stars"></div>

      <motion.div
        className="loading-heart"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ repeat: Infinity, duration: 1 }}
      >
        ❤️
      </motion.div>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .3 }}
      >
        Happy Birthday Mankuu💋😘
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .8 }}
      >
        Ummmmmaaahh💋💋💋💋😘😘😘😘Meraa bachhaaa🤗🤗...
      </motion.h2>

      <div className="progress">
        <div className="progress-bar"></div>
      </div>

    </div>
  );
}