import { useState } from "react";
import { motion } from "framer-motion";

import photo4 from "./assets/photo4.png";
import photo5 from "./assets/photo5.png";
import photo6 from "./assets/photo6.png";
import photo7 from "./assets/photo7.png";
import photo8 from "./assets/photo8.png";
import photo9 from "./assets/photo9.png";
import photo10 from "./assets/photo10.png";
import photo11 from "./assets/photo11.png";
import photo12 from "./assets/photo12.png";
import photo13 from "./assets/photo13.png";
import photo14 from "./assets/photo14.png";

export default function MediaGallery({ onNext }) {

  const memories = [
    {
      photo: photo4,
      text: "Every moment with you is a beautiful memory ❤️",
    },
    {
      photo: photo5,
      text: "Your smile makes my whole day brighter ❤️",
    },
    {
      photo: photo6,
      text: "Every picture reminds me how lucky I am ❤️",
    },
    {
      photo: photo7,
      text: "You are my favorite person forever ❤️",
    },
    {
      photo: photo8,
      text: "Every laugh with you is priceless ❤️",
    },
    {
      photo: photo9,
      text: "You complete my world ❤️",
    },
    {
      photo: photo10,
      text: "Every memory with you is unforgettable ❤️",
    },
    {
      photo: photo11,
      text: "My heart belongs only to you ❤️",
    },
    {
      photo: photo12,
      text: "Life is beautiful because of you ❤️",
    },
    {
      photo: photo13,
      text: "Thank you for every beautiful moment ❤️",
    },
    {
      photo: photo14,
      text: "This is only the beginning of our forever ❤️",
    },
  ];

  const [index, setIndex] = useState(0);

  const nextMemory = () => {
    if (index < memories.length - 1) {
      setIndex(index + 1);
    } else {
      onNext();
    }
  };

  return (
    <div className="gallery">

      <motion.h1
        key={index}
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        ❤️ Memory {index + 1} ❤️
      </motion.h1>

      <motion.img
        key={memories[index].photo}
        src={memories[index].photo}
        className="gallery-photo"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      />

      <motion.p
        key={memories[index].text}
        className="memory-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {memories[index].text}
      </motion.p>

      <div className="dots">
        {memories.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active-dot" : "dot"}
          ></span>
        ))}
      </div>

      <button onClick={nextMemory}>
        {index === memories.length - 1
          ? "Continue ❤️"
          : "Next Memory →"}
      </button>

    </div>
  );
}