"use client";

import { useEffect, useState } from "react";

interface MerchProps {
  isVisible: boolean;
}

const images = [
  "/images/vc2.PNG",
  "/images/vc2.PNG",
  "/images/vc2.PNG",
  "/images/vc2.PNG",
  "/images/vc2.PNG",
  "/images/vc2.PNG",
  "/images/vc2.PNG",
  "/images/vc2.PNG",
];

export default function Merch({ isVisible }: MerchProps) {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isVisible || isHovered) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [isVisible, isHovered]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 top-[60px] bg-[#030613] z-50 overflow-hidden flex items-center justify-center">
      
      {/* SVG WATER FILTER */}
      <svg className="absolute w-0 h-0">
        <filter id="water-distortion">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.02"
            numOctaves="3"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          >
            <animate
              attributeName="scale"
              values="0;40;25;40;0"
              dur="0.7s"
              repeatCount="1"
            />
          </feDisplacementMap>
        </filter>
      </svg>

      <h1 className="
  absolute top-16 left-1/2 -translate-x-1/2
  text-[80px] md:text-[120px]
  font-extrabold
  tracking-[0.15em]
  text-white
  drop-shadow-[0_0_25px_rgba(200,200,200,0.7)]
  pointer-events-none
">
  MERCHANDISE
</h1>
      
      {/* CAROUSEL */}
      <div className="relative w-full h-[520px] flex items-center justify-center perspective-[1400px]">

        {images.map((img, i) => {
          const pos = (i - active + images.length) % images.length;
          const offset =
            pos > images.length / 2 ? pos - images.length : pos;

          const spacing = 280;
          const curve = 35;
          const tilt = 6;
          const scaleFactor = 0.08;
          const fadeFactor = 0.2;

          const x = offset * spacing;
          const y = Math.abs(offset) * curve - (offset === 0 ? 20 : 0);
          const rotate = offset * tilt;
          const scale = 1 - Math.abs(offset) * scaleFactor;
          const opacity = 1 - Math.abs(offset) * fadeFactor;
          const z = 50 - Math.abs(offset);

          return (
            <div
              key={i}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              style={{
                transform: `
                  translateX(${x}px)
                  translateY(${y}px)
                  rotateY(${rotate}deg)
                  scale(${scale})
                `,
                opacity,
                zIndex: z,
              }}
              className="
                group
                absolute w-[260px] h-[420px]
                rounded-3xl overflow-hidden
                ring-1 ring-white/40
                shadow-[0_0_30px_rgba(192,192,192,0.35)]
                transition-all duration-[1200ms] ease-in-out
                hover:scale-105
              "
            >
              {/* IMAGE */}
              <img
                src={img}
                alt=""
                className="
                  w-full h-full object-cover
                  transition-all duration-700 ease-out
                  group-hover:scale-110
                  group-hover:saturate-150
                  group-hover:[filter:url(#water-distortion)]
                "
              />

              {/* SHIMMER / REFLECTION */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-br from-white/10 via-transparent to-white/5
                  opacity-0 group-hover:opacity-100
                  transition duration-500
                  mix-blend-overlay
                "
              />

              {/* SUBTLE GLOSS */}
              <div
                className="
                  absolute inset-0
                  bg-white/5
                  opacity-0 group-hover:opacity-100
                  transition duration-300
                "
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}