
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

        <h1>💌 My Mankuu ❤️</h1>

        <div className="letter-content">

          <p>
            <b>Happy Birthday Mera Pyara Bachaa... 🎂❤️</b>
          </p>

          <p>
            Aaj ka din mere liye bhi bahut special hai...
            kyunki aaj meri life ke sabse special insaan ka birthday hai. ❤️
          </p>

          <p>
            Mankuu...
            <br />
            shayad main words mein kabhi explain hi nahi kar paunga
            ki tum mere liye kitni special ho.
          </p>

          <p>
            Tum meri life ka woh beautiful part ho
            jiske bina sab kuch thoda adhura sa lagta hai.
            <br />
            Tumhari ek smile mera pura mood change kar deti hai...
            aur tumhari ek choti si baat bhi mere dil mein reh jaati hai. ❤️
          </p>

          <p>
            Mera Pyara Bachaa...
            <br />
            main bas itna chahta hoon ki tum hamesha khush raho.
            <br />
            Tumhari aankhon mein kabhi aansu na aaye
            aur agar kabhi aaye bhi...
            to unhe pochhne ke liye main tumhare paas rahun. 🥺❤️
          </p>

          <p>
            Life mein chahe kitni bhi problems aayein,
            kitne bhi difficult moments aayein...
            <br />
            bas ek baat hamesha yaad rakhna —
            <br />
            <b>tum kabhi akeli nahi ho.</b>
          </p>

          <p>
            Main tumhare saath sirf tumhari happy moments mein nahi,
            balki tumhare difficult days mein bhi khada rahunga.
            <br />
            Tumhari smile mein khush hounga
            aur tumhari sadness mein tumhara haath pakadunga. ❤️
          </p>

          <p>
            Mankuu...
            <br />
            thank you for being you.
            <br />
            Thank you for making my life a little more beautiful
            just by being a part of it. ✨
          </p>

          <p>
            Tum mere liye sirf ek person nahi ho...
            <br />
            tum meri happiness ho,
            meri peace ho,
            meri favourite feeling ho
            aur mere dil ka sabse khoobsurat hissa ho. ❤️
          </p>

          <p>
            On your special day,
            <br />
            meri bas ek hi wish hai...
            <br />
            <b>
              May you always smile,
              may all your dreams come true
              and may life give you every happiness you deserve. ✨
            </b>
          </p>

          <p>
            Aur haan...
            <br />
            chahe time kitna bhi badal jaaye,
            <br />
            meri feelings tumhare liye kabhi kam nahi hongi.
          </p>

          <p>
            <b>
              Mankuu,
              <br />
              you will always have a very special place in my heart. ❤️
            </b>
          </p>

          <p>
            Happy Birthday once again
            <br />
            <b>Mera Pyara Bachaa... 🎂🥺❤️</b>
          </p>

          <p>
            I hope this year brings you
            lots of smiles,
            beautiful memories
            and all the happiness in the world. 🌎✨
          </p>

          <p>
            <b>
              I Love You Mankuu...
              <br />
              Today, Tomorrow and Always. ❤️
            </b>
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

