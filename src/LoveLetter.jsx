import { motion } from "framer-motion";
import "./index.css";

export default function LoveLetter({ onNext }) {
  return (
    <div className="letter-container">

      <motion.div
        className="letter-card"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <h1>💌 My Dearest Janu ❤️</h1>

        <div className="letter-content">

          <p><b>Happy Birthday My Love... 🎂❤️</b></p>

          <p>
            Sometimes I wonder... <br />
            kaise ek choti si nazar poori life badal sakti hai.
          </p>

          <p>
            <b>याद है...</b><br />
            11वीं क्लास।<br />
            हम पहली बार मिले थे।<br />
            ना कोई बात हुई थी,<br />
            ना कोई परिचय।<br />
            बस आँखों ही आँखों में कुछ कनेक्शन सा महसूस हुआ।<br />
            तब शायद हमें भी पता नहीं था कि एक दिन ये फीलिंग इतनी स्पेशल बन जाएगी।
          </p>

          <p>
            <b>कौन जानता था...</b><br />
            एक खामोश सी शुरुआत एक खूबसूरत प्रेम कहानी बन जाएगी। ❤️
          </p>

          <p>
            आज भी जब उस दिन के बारे में सोचता हूं,<br />
            तो मुस्कुराना आता है।<br />
            कभी सोचा नहीं था कि जिस लड़की को सिर्फ दूर से देखा था,<br />
            वो एक दिन मेरी दुनिया बन जाएगी।
          </p>

          <p>
            You are not just my girlfriend...<br />
            you are my peace,<br />
            my happiness,<br />
            my safe place. ❤️
          </p>

          <p>
            Tumhare saath har choti si memory mere liye priceless hai.
            Tumhari smile, tumhari baatein, tumhara gussa,
            tumhari care... sab kuch mere dil ke bahut kareeb hai.
          </p>

          <p>
            Life perfect ho ya na ho...
            <br />
            but with you, it always feels beautiful.
          </p>

          <p>
            Thank you for coming into my life and making it brighter every single day.
          </p>

          <p>
            On your birthday, bas itni si dua hai...
          </p>

          <p>
            May God always keep you smiling, healthy and happy. ✨
          </p>

          <p>
            Aur agar kabhi life me problems aaye,
            <br />
            to yaad rakhna...
          </p>

          <p>
            Main hamesha tumhare saath khada rahunga.
          </p>

          <p>
            No matter what happens...
          </p>

          <p>
            <b>I will always choose you. ❤️</b>
          </p>

          <p>
            Happy Birthday Meri Jaan...
          </p>

          <p>
            <b>I Love You Today, Tomorrow and Forever. ❤️</b>
          </p>

          <h2>Forever Yours ❤️</h2>

        </div>

        <button className="letter-btn" onClick={onNext}>
          Continue ❤️
        </button>

      </motion.div>

    </div>
  );
}