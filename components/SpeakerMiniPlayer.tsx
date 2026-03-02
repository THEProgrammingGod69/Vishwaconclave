"use client";

import { useEffect, useRef, useState } from "react";

interface SpeakerMiniPlayerProps {
  videoId: string;
  onPlayStateChange: (playing: boolean) => void;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export default function SpeakerMiniPlayer({
  videoId,
  onPlayStateChange,
}: SpeakerMiniPlayerProps) {
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMini, setIsMini] = useState(false);

  // Mini player on scroll
  useEffect(() => {
    const onScroll = () => setIsMini(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Load YouTube API + Player
  useEffect(() => {
    if (window.YT) {
      createPlayer();
      return;
    }

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);

    window.onYouTubeIframeAPIReady = createPlayer;

    function createPlayer() {
      if (!containerRef.current) return;

      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId,
        events: {
          onStateChange: (e: any) => {
            if (e.data === 1) onPlayStateChange(true); // playing
            if (e.data === 2 || e.data === 0) onPlayStateChange(false); // paused / ended
          },
        },
        playerVars: {
  enablejsapi: 1,
  modestbranding: 1,
  rel: 0,
},

      });
    }
  }, [videoId, onPlayStateChange]);

  return (
    <div style={isMini ? miniStyle : normalStyle}>
      <div id="yt-player" ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

const normalStyle = {
  width: "100%",
  height: "100%",
};

const miniStyle = {
  position: "fixed" as const,
  bottom: "20px",
  right: "20px",
  width: "320px",
  height: "180px",
  zIndex: 9999,
  borderRadius: "12px",
  overflow: "hidden",
  backgroundColor: "#000",
  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
};
