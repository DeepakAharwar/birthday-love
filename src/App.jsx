import Password from "./Password";
import "./index.css";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import { useEffect, useState } from "react";
import Loading from "./Loading";
import LockScreen from "./LockScreen";
import Galaxy from "./Galaxy";
import MemoryBook from "./memorybook";
import BookPages from "./Bookpages.jsx";
import VideoScreen from "./VideoScreen";
import MediaGallery from "./MediaGallery";
import VideoTwo from "./VideoTwo";
import LoveLetter from "./LoveLetter";
import Birthday from "./Birthday";
import "./Birthday.css";
import Fireworks from "./Fireworks";
import FinalPhoto from "./FinalPhoto";
export default function App() {
const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [unlock, setUnlock] = useState(false);
  const [galaxy,setGalaxy]=useState(false);
  const [book, setBook] = useState(false);
const [bookPages, setBookPages] = useState(false);
const [videoOne, setVideoOne] = useState(false);
const [gallery, setGallery] = useState(false);
const [videoTwo, setVideoTwo] = useState(false);
const [loveLetter, setLoveLetter] = useState(false);
const [birthday, setBirthday] = useState(false);
const [fireworks, setFireworks] = useState(false);
const [finalPhoto, setFinalPhoto] = useState(false);

  if (!unlocked) {
  return (
    <Password
      onUnlock={() => {
        setUnlocked(true);
        setLoading(true);

        setTimeout(() => {
          setLoading(false);
        }, 4000);
      }}
    />
  );
}
if (loading) {
  return <Loading />;
}
if (bookPages) {
  return (
    <BookPages
      onNext={() => {
        setBookPages(false);
        setVideoOne(true);
      }}
    />
  );
}
if (videoOne) {
  return (
    <VideoScreen
      onNext={() => {
        setVideoOne(false);
        setGallery(true);
      }}
    />
  );
}
if (gallery) {
  return (
    <MediaGallery
      onNext={() => {
        setGallery(false);
        setVideoTwo(true);
      }}
    />
  );
}
if (videoTwo) {
  return (
    <VideoTwo
      onNext={() => {
        setVideoTwo(false);
        setLoveLetter(true);
      }}
    />
  );
}
if (loveLetter) {
  return (
    <LoveLetter
      onNext={() => {
        setLoveLetter(false);
        setBirthday(true);
      }}
    />
  );
}
if (birthday) {
  return (
    <Birthday
      onNext={() => {
        setBirthday(false);
        setFireworks(true);
      }}
    />
  );
}
if (fireworks) {
  return (
    <Fireworks
      onNext={() => {
        setFireworks(false);
        setFinalPhoto(true);
      }}
    />
  );
}
if (fireworks) {
  return (
    <Fireworks
      onNext={() => {
        setFireworks(false);
        setFinalPhoto(true);
      }}
    />
  );
}
if (finalPhoto) {
  return <FinalPhoto />;
}
if (book) {
  return (
    <MemoryBook
      onNext={() => {
        setBook(false);
        setBookPages(true);
      }}
    />
  );
}
if (galaxy) {
  return (
    <Galaxy
      onNext={() => {
        setGalaxy(false);
        setBook(true);
      }}
    />
  );
}

if (unlock) {
  return (
    <LockScreen
      onUnlock={() => {
        setUnlock(false);
        setGalaxy(true);
      }}
    />
  );
}

return (
    <div className="hero">

      <div className="stars"></div>

     
      <div className="shooting shooting1"></div>
      <div className="shooting shooting2"></div>
      <div className="shooting shooting3"></div>

      <div className="sparkle sparkle1">✨</div>
      <div className="sparkle sparkle2">💖</div>
      <div className="sparkle sparkle3">🌸</div>
      <div className="sparkle sparkle4">💕</div>

      <div className="floating heart1">💖</div>
      <div className="floating heart2">💕</div>
      <div className="floating heart3">💗</div>
      <div className="floating heart4">✨</div>
      <div className="floating heart5">🌸</div>

      <motion.div
        className="card"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >

        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          <FaHeart className="mainHeart" />
        </motion.div>

        <h3>💌 FOR MY ONE AND ONLY 💌</h3>

        <h1>🎉 Happy Birthday</h1>

        <h2>❤️ Mankuu... ❤️</h2>

        <p>
          🌙 Every star reminds me of you
          <br />
          🌸 Every smile begins with you
          <br />
          💕 Every heartbeat whispers your name
        </p>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setUnlock(true)}
        >
          💖 Begin Our Story
        </motion.button>

      </motion.div>

    </div>
  );
}
