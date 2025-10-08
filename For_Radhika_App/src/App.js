import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function ForRadhika() {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState("");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-pink-100 via-rose-100 to-white text-center p-6">
      <audio autoPlay loop>
        <source src="/romantic.mp3" type="audio/mpeg" />
      </audio>

      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-md"
        >
          <h1 className="text-2xl font-semibold mb-4 text-rose-600">Hey Radhika 🌸</h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            I made something special just for you. Every line, every second here…
            is a little piece of how much you mean to me.
          </p>
          <Button className="mt-6 bg-rose-500 hover:bg-rose-600" onClick={() => setStep(2)}>
            Continue 💖
          </Button>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-4xl font-bold text-rose-500 mb-4 animate-pulse">
            Radhika 💖✨🌸
          </h2>
          <video
            src="/guitar.mp4"
            autoPlay
            loop
            controls={false}
            className="rounded-2xl shadow-lg border-4 border-rose-200 w-80 h-48 object-cover"
          />
          <Button className="mt-6 bg-rose-500 hover:bg-rose-600" onClick={() => setStep(3)}>
            Next 🌷
          </Button>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-md"
        >
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Radhika… every smile of yours feels like sunshine, every word from you
            feels like music. I can’t help but imagine a life filled with your laughter.
            So, here I am, asking from my heart…
          </p>
          <h2 className="text-2xl font-semibold text-rose-600 mb-6">Will you be mine? 💞</h2>
          <div className="flex gap-6 justify-center">
            <Button
              className="bg-green-500 hover:bg-green-600"
              onClick={() => setAnswer("yes")}
            >
              Yes ✅
            </Button>
            <Button
              className="bg-gray-400 hover:bg-gray-500"
              onClick={() => setAnswer("notyet")}
            >
              Not Yet 🕰️
            </Button>
          </div>
        </motion.div>
      )}

      {answer === "yes" && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mt-8 text-rose-600 text-xl font-semibold"
        >
          You just made my world brighter, Radhika ❤️
          <p className="mt-4 text-sm">From Nikhil 💌</p>
        </motion.div>
      )}

      {answer === "notyet" && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mt-8 text-gray-600 text-xl font-semibold"
        >
          That’s okay 😊 I’ll keep waiting with a smile.
          <p className="mt-4 text-sm">From Nikhil 💌</p>
        </motion.div>
      )}
    </div>
  );
}