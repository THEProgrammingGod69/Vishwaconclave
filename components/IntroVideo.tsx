"use client";
import { useEffect, useRef } from "react";

interface IntroVideoProps {
  onFinish: () => void;
}

export default function IntroVideo({ onFinish }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play();
      video.onended = onFinish;
    }
  }, [onFinish]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black z-50 overflow-hidden">
      <video
        ref={videoRef}
        src="/videos/intro.mp4"
        muted
        autoPlay
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      <button
        onClick={onFinish}
        className="absolute bottom-6 right-6 bg-white text-black px-4 py-2 rounded-lg z-50"
      >
        Skip
      </button>
    </div>
  );
}
