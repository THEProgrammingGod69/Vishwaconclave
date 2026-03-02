"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface IntroVideoProps {
  onFinish: () => void;
}

export default function IntroVideo({ onFinish }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            video.onended = handleEnd;
          })
          .catch((err) => console.warn("Autoplay prevented:", err));
      }
    }
  }, []);

  const handleEnd = () => {
    setFadeOut(true);
    setTimeout(onFinish, 1000);
  };

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-50 overflow-hidden transition-opacity duration-1000 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Blurred background */}
      <div
        className="absolute inset-0 bg-cover bg-center filter blur"
        style={{
          backgroundImage: "url('/images/background.png')", // your background image
        }}
      />

      {/* Video */}
      <video
        ref={videoRef}
        src="/videos/intro.mp4"
        muted
        autoPlay
        playsInline
        preload="auto"
        className="absolute top-0 left-0 w-full h-full object-contain z-10"
      />

      {/* Skip Button */}
      <motion.button
        onClick={handleEnd}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-6 right-6 bg-white text-black px-4 py-2 rounded-lg z-20 font-semibold shadow-lg hover:scale-105 transition-transform"
      >
        Skip
      </motion.button>
    </div>
  );
}