// app/page.tsx
"use client";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { FilmRoll } from "../components/FilmRoll";
import { Navbar } from "../components/navigation";
import AboutSection from "../components/about-section";
import { DomainsSection } from "../components/domains-section";
import { WhyVcSection } from "../components/why-vc-section";
import { ContactSection } from "../components/contact-section";
import IntroVideo from "../components/IntroVideo";
import Narratives from "@/components/narratives";
import Merch from "@/components/merch";



type Section = "home" | "about" | "domains" | "why" | "narratives" | "merch" | "contact" ;

export default function HomePage() {
  const [showIntro, setShowIntro] = useState(true);
  const [currentSection, setCurrentSection] = useState<Section>("home");

  const images = ["/images/NG.jpeg", "/images/GL.png", "/images/PP.png","/images/GM.jpg", "/images/AIM.png", "/images/DA.png", "/images/KK.JPG"];

  useEffect(() => {
    const hasSeen = sessionStorage.getItem("introPlayed");
    if (hasSeen) setShowIntro(false);
  }, []);

  const handleFinish = () => {
    setShowIntro(false);
    sessionStorage.setItem("introPlayed", "true");
  };

  const handleAboutClick = () => setCurrentSection("about");
  const handleDomainsClick = () => setCurrentSection("domains");
  const handleWhyClick = () => setCurrentSection("why");
  const handleHomeClick = () => setCurrentSection("home");
  const handleContactClick = () => setCurrentSection("contact");
  const handleNarrativesClick = () => setCurrentSection("narratives");
  const handleMerchClick = () => setCurrentSection("merch");



  if (showIntro) {
    return <IntroVideo onFinish={handleFinish} />;
  }

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Navigation Bar */}
      <Navbar
        onAboutClick={handleAboutClick}
        onDomainsClick={handleDomainsClick}
        onHomeClick={handleHomeClick}
        onWhyClick={handleWhyClick}
        onContactClick={handleContactClick}
        onNarrativesClick={handleNarrativesClick}
        onMerchClick={handleMerchClick}
      />

      {/* Film roll - centered behind text */}
      <motion.div
        className="absolute top-1/2 left-0 right-0 -translate-y-1/2 w-full z-10 opacity-95 mt-3"
        animate={{ x: currentSection !== "home" ? "100%" : 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        <FilmRoll images={images} direction="left" />
      </motion.div>

      {/* Central text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-30"
        animate={{ x: currentSection !== "home" ? "100%" : 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        <div className="relative text-center">
          <div className="absolute inset-0 blur-3xl">
            <h1
              className="text-4xl sm:text-6xl md:text-8xl lg:text-[120px] tracking-wider text-yellow-400 opacity-80 px-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              VISHWACONCLAVE
            </h1>
          </div>
          <h1
            className="relative text-yellow-400 drop-shadow-2xl brightness-110 px-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              textShadow:
                "0 0 60px rgba(250, 204, 21, 0.9), 0 0 100px rgba(250, 204, 21, 0.5), 0 0 140px rgba(250, 204, 21, 0.3), 0 6px 16px rgba(0, 0, 0, 0.9)",
              fontSize: "clamp(2rem, 8vw, 7rem)", // responsive font size
              lineHeight: "1.1",
            }}
          >
            VISHWACONCLAVE
          </h1>
          <p
            className="relative text-white tracking-[0.3em] uppercase -mt-0 brightness-110 px-2 sm:px-4"
            style={{
              fontFamily: "Algerian, serif",
              textShadow:
                "0 0 30px rgba(255, 255, 255, 0.8), 0 0 50px rgba(255, 255, 255, 0.4), 0 4px 12px rgba(0, 0, 0, 0.9)",
              fontSize: "clamp(0.8rem, 4vw, 2.5rem)",
            }}
          >
            Thought Begins Here
          </p>
        </div>
      </motion.div>

      {/* Corner accents */}
      {/*<div className="absolute top-24 left-8 w-24 h-24 border-l-2 border-t-2 border-amber-500/30" />
      <div className="absolute top-24 right-8 w-24 h-24 border-r-2 border-t-2 border-amber-500/30" />
      <div className="absolute bottom-8 left-8 w-24 h-24 border-l-2 border-b-2 border-amber-500/30" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-amber-500/30" />*/}

      {/* Sections */}
      {currentSection === "about" && (
  <AboutSection />
)}
      <DomainsSection isVisible={currentSection === "domains"} />
      <WhyVcSection isVisible={currentSection === "why"} />
      <ContactSection isVisible={currentSection === "contact"} />
      <Narratives isVisible={currentSection === "narratives"} />
      <Merch isVisible={currentSection === "merch"} />

    </div>
  );
}
