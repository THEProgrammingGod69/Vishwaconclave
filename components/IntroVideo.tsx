"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface IntroVideoProps {
  onFinish: () => void;
}

export default function IntroVideo({ onFinish }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fadeOut, setFadeOut] = useState(false);

  // Handle autoplay and video end
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            video.onended = handleEnd;
          })
          .catch((err) => {
            console.warn("Autoplay prevented:", err);
          });
      }
    }
  }, []);

  // Fade-out transition when video ends or Skip clicked
  const handleEnd = () => {
    setFadeOut(true);
    setTimeout(onFinish, 1000); // Wait for fade-out animation
  };

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center bg-black z-50 overflow-hidden transition-opacity duration-1000 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        src="/videos/intro.mp4"
        muted
        autoPlay
        playsInline
        preload="auto"
        // Responsive styling
        className="
          absolute top-0 left-0 w-full h-full object-content bg-black
        "
      />

      {/* Skip Button */}
      <motion.button
        onClick={handleEnd}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-6 right-6 bg-white text-black px-4 py-2 rounded-lg z-50 font-semibold shadow-lg hover:scale-105 transition-transform"
      >
        Skip
      </motion.button>
    </div>
  );
}
