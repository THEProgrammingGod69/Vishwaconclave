'use client';
import React from "react";
import { motion } from "motion/react";

interface FilmRollProps {
  images: string[];
  direction?: "left" | "right";
}

export function FilmRoll({ images, direction = "left" }: FilmRollProps) {
  // Create perforations for the film strip
  const perforations = Array.from({ length: 50 }, (_, i) => i);

  return (
    <div className="relative">
      {/* Film strip container */}
      <div className="relative bg-gradient-to-b from-zinc-800 via-zinc-700 to-zinc-800 rounded-lg overflow-hidden shadow-2xl">
        {/* Top perforations */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-zinc-900 flex items-center justify-around px-2 z-10">
          {perforations.map((i) => (
            <div
              key={`top-${i}`}
              className="w-4 h-2 bg-black"
            />
          ))}
        </div>

        {/* Bottom perforations */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-zinc-900 flex items-center justify-around px-2 z-10">
          {perforations.map((i) => (
            <div
              key={`bottom-${i}`}
              className="w-4 h-2 bg-black"
            />
          ))}
        </div>

        {/* Scrolling film frames */}
        <div className="relative h-[600px] overflow-hidden">
          <motion.div
            className="flex gap-4 px-4 absolute h-full items-center"
            style={{ willChange: "transform" }}
            animate={{
              x: direction === "left" ? [0, -1920] : [-1920, 0],
            }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {/* Duplicate images for seamless loop - increased repetitions */}
            {[...images, ...images, ...images, ...images, ...images, ...images].map((img, idx) => (
              <React.Fragment key={`frame-${idx}`}>
                <div
                  className="relative flex-shrink-0 w-80 h-[500px] bg-black rounded border-4 border-zinc-900 overflow-hidden"
                  style={{ willChange: "transform" }}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  {/* Film frame overlay */}
                  <div className="absolute inset-0 border-2 border-zinc-800 pointer-events-none" />
                </div>

                {/* Vertical divider between images */}
                <div className="flex-shrink-0 w-4 h-[600px] bg-zinc-900 flex flex-col items-center justify-around gap-2 py-2">
                  {Array.from({ length: 20 }, (_, i) => (
                    <div key={`divider-${idx}-${i}`} className="w-2 h-8 bg-black" />
                  ))}
                </div>
              </React.Fragment>
            ))}
          </motion.div>
        </div>

        {/* Side perforations */}
        <div className="absolute left-0 top-0 bottom-0 w-4 bg-zinc-900 flex flex-col items-center justify-around py-2">
          {Array.from({ length: 16 }, (_, i) => (
            <div key={`left-${i}`} className="w-2 h-3.5 bg-black" />
          ))}
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-4 bg-zinc-900 flex flex-col items-center justify-around py-2">
          {Array.from({ length: 16 }, (_, i) => (
            <div key={`right-${i}`} className="w-2 h-3.5 bg-black" />
          ))}
        </div>
      </div>
    </div>
  );
}
