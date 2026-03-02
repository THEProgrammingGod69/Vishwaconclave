"use client";

import { motion } from "motion/react";
import SpeakerMiniPlayer from "./SpeakerMiniPlayer";
import { useState } from "react";
import { Footer } from "./GlobalFooter";

interface SessionsSectionProps {
  isVisible: boolean;
}

export default function SessionsSection({ isVisible }: SessionsSectionProps) {
  const [playing, setPlaying] = useState(false);

  if (!isVisible) return null;

  return (
    <div className="absolute top-20 inset-0 w-full min-h-screen overflow-y-auto overflow-x-hidden z-40">

      {/* ================= BACKGROUND VIDEO LAYER ================= */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">

        {/* 🎥 Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute w-full h-full object-cover"
        >
          <source src="/videos/background.mp4" type="video/mp4" />
        </video>

        {/* 🌑 Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/75" />

        {/* ✨ Soft golden radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.08),transparent_60%)]" />

        {/* 🏛️ Vishwaconclave Logo */}
        <motion.img
          src="/images/vc-logo.png"
          alt="Vishwaconclave"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] md:w-[1100px] blur-[2px]"
        />
      </div>

      {/* ================= PAGE CONTENT ================= */}
      <div className="relative min-h-[120vh] pb-40">
        <div className="relative z-10 px-4 md:px-8 py-12">

          {/* ================= HERO MINI PLAYER ================= */}
          <div className="relative w-full max-w-6xl mx-auto h-[60vh] mb-20 rounded-3xl overflow-hidden shadow-2xl bg-gray-900/80 backdrop-blur-md group">

            {/* Video Player */}
            <div className="absolute inset-0 w-full h-full z-10">
              <SpeakerMiniPlayer
                videoId="Jfhc8FYSjCc"
                onPlayStateChange={setPlaying}
              />
            </div>

            {/* Text Strip */}
            <motion.div
              animate={{
                opacity: playing ? 0 : 1,
                y: playing ? 40 : 0,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute bottom-0 left-0 w-full min-h-[140px] bg-black/70 backdrop-blur-md z-20 pointer-events-none flex flex-col items-center justify-center p-6 border-t border-white/10"
            >
              <h2 className="text-3xl md:text-5xl font-semibold mb-3 text-white text-center drop-shadow-lg">
                Shri Nitin Gadkari
              </h2>

              <p className="opacity-90 text-sm md:text-lg text-gray-200 text-center drop-shadow-md max-w-2xl">
                Minister for Road Transport & Highways in the Government of India
              </p>
            </motion.div>
          </div>

          {/* ================= TITLE SECTION ================= */}
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1
              className="text-5xl md:text-7xl lg:text-7xl font-semibold text-yellow-500 relative inline-block tracking-wide mb-8"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Narratives
              <span className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-32 md:w-48 h-1.5 bg-yellow-500 rounded-full shadow-[0_0_12px_rgba(234,179,8,0.8)]" />
            </h1>

            <p className="text-white leading-relaxed text-lg mt-6">
              Watch exclusive Vishwaconclave talks and keynote sessions from
              industry leaders.
            </p>
          </motion.div>

          {/* ================= UK NARRATIVES VIDEO CARD ================= */}
          <div className="mt-14 mb-5 flex justify-center max-w-none pb-6">
            <div className="w-[1400px] min-h-[520px] grid grid-cols-1 md:grid-cols-2 gap-6 p-6 ring-1 ring-white/40 rounded-3xl backdrop-blur-md bg-black/40 shadow-[0_0_30px_rgba(192,192,192,0.35)]">

              {/* Left: Thumbnail */}
              <a
                href="https://youtu.be/qWnK_bpVfjI"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group"
              >
                <img
                  src="https://img.youtube.com/vi/qWnK_bpVfjI/hqdefault.jpg"
                  alt="UK Narratives Session"
                  className="w-full h-full object-cover group-hover:opacity-90 transition rounded-xl"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-black/70 rounded-full flex items-center justify-center text-white text-2xl group-hover:scale-110 transition shadow-lg">
                    ▶
                  </div>
                </div>
              </a>

              {/* Right: Description */}
              <div className="p-10 flex flex-col justify-center text-white space-y-5">
                <h2 className="text-2xl md:text-3xl font-semibold text-yellow-500">
                  Reimagining India’s Scientific Destiny | Dr. Raghunath Mashelkar
                </h2>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Experience insightful discussions from our VishwaNarratives
                  session, where speakers shared perspectives on global
                  storytelling, leadership, and creative impact.
                </p>
                <a
                  href="https://youtu.be/qWnK_bpVfjI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-yellow-300 underline w-fit font-medium"
                >
                  Watch on YouTube →
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Append Footer Natively Inside the Scroll Container */}
        <div className="w-full pointer-events-auto mt-20">
          <Footer />
        </div>
      </div>
    </div>
  );
}