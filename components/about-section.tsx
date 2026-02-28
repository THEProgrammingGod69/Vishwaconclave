"use client";

import React, { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Scene from "../components/Scene";
import "../components/styles.css";
import { motion, AnimatePresence, cubicBezier } from "framer-motion";

export default function AboutSection() {
  const domainsList = [
  "Aesthetics",
  "Creatives",
  "Content",
  "Curation",
  "Finance",
  "General Execution",
  "Media",
  "Outreach",
  "Publicity",
  "PR & Branding",
  "Production",
  "Research",
  "Sponsorship",
  "Website"
];

  /* ---------------- CAROUSEL IMAGES ---------------- */

  const conclaveImages = [
    "/images/conclave1.png",
    "/images/conclave2.JPG",
    "/images/conclave3.JPG",
  ];

  const forumImages = [
    "/images/forum1.JPG",
    "/images/forum2.jpg",
    "/images/forum3.jpg",
  ];

  /* ---------------- CAROUSEL STATE ---------------- */

  const extendedConclaveImages = [
  conclaveImages[conclaveImages.length - 1],
  ...conclaveImages,
  conclaveImages[0],
];

const extendedForumImages = [
  forumImages[forumImages.length - 1],
  ...forumImages,
  forumImages[0],
];

const [conclaveIndex, setConclaveIndex] = useState(1);
const [forumIndex, setForumIndex] = useState(1);
const [isAnimating, setIsAnimating] = useState(true);

const nextSlide = () => {
  setConclaveIndex((prev) => prev + 1);
};

const prevSlide = () => {
  setConclaveIndex((prev) => prev - 1);
};

const handleTransitionEnd = () => {
  if (conclaveIndex === 0) {
    setIsAnimating(false);
    setConclaveIndex(conclaveImages.length);
  }
  if (conclaveIndex === conclaveImages.length + 1) {
    setIsAnimating(false);
    setConclaveIndex(1);
  }
};

  return (
    <>
      {/* ---------------- 3D BACKGROUND ---------------- */}
      <div id="canvas-container">
        <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
          <color attach="background" args={["#030613"]} />
          <fog attach="fog" args={["#000000", 10, 80]} />

          <ambientLight intensity={0.2} />
          <directionalLight position={[20, 10, 20]} intensity={2} />
          <pointLight position={[-20, -10, -20]} intensity={0.5} color="#4488ff" />

          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* ---------------- SCROLL CONTAINER ---------------- */}
      <div className="about-scroll-container">
        <main>
          {/* ---------------- ABOUT ---------------- */}
          <section className="about-section" id="home">
            <div className="about-container">
              <h1 className="about-title">
  <span className="gold-gradient">VishwaConclave</span>
</h1>

              <p className="about-description">
                VishwaConclave is among India’s first truly multidisciplinary,
                student-centric conclaves fostering meaningful conversations
                between students and leaders across diverse fields.
              </p>

              <div className="about-cards">
                <div className="about-card">
                  <div className="icon">👤</div>
                  <h3>Integrity</h3>
                  <p>Anchored in honesty and accountability.</p>
                </div>

                <div className="about-card">
                  <div className="icon">💡</div>
                  <h3>Discourse</h3>
                  <p>Where ideas meet purpose.</p>
                </div>

                <div className="about-card">
                  <div className="icon">🎯</div>
                  <h3>Cognizance</h3>
                  <p>Guided by awareness and insight.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ---------------- EVENTS ---------------- */}
          <section className="section events-wrapper" id="about">
            <div className="events-container">
              <h2 className="events-heading">
  <span className="gold-gradient">Events</span>
</h2>

              <div className="events-cards grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* ---------------- CONCLAVE ---------------- */}
                <div className="event-card group transition-all duration-500 ease-in-out">
                  <div className="event-image">
                    <button
                      className="nav-btn left"
                      onClick={prevSlide}
                    >
                      ‹
                    </button>

                   <div className="carousel-wrapper">
                    <motion.div
                      className="carousel-track"
                      animate={{ x: `-${conclaveIndex * 100}%` }}
                      transition={
                        isAnimating
                          ? { type: "tween", ease: "easeInOut", duration: 0.6 }
                          : { duration: 0 }
                      }
                      onUpdate={() => setIsAnimating(true)}
                      onAnimationComplete={handleTransitionEnd}
                    >
                      {extendedConclaveImages.map((img: string, i: number) => (
                        <img
                          key={i}
                          src={img}
                          alt="VishwaConclave"
                          className="carousel-image"
                        />
                      ))}
                    </motion.div>
                  </div>
                  
                    <button
                      className="nav-btn right"
                      onClick={nextSlide}
                    >
                      ›
                    </button>
                  </div>

                  <div className="event-info">
                    <h3>VishwaConclave</h3>
                     <h4>Where Learning Meets Innovation</h4>

                      <div className="expand-content">
                     <p>VishwaConclave, the student-led event by Vishwakarma Institute of Technology, Pune, 
                      brings together trailblazers from diplomacy, defense, technology, arts, and entrepreneurship. 
                      Beyond inspiring talks, it’s an immersive experience: interactive workshops, creative sessions,
                       live band performances, high-tea, and exclusive event merchandise make every moment memorable. 
                       </p>
                     <p>Past editions have hosted Retd. Vice Admiral Girish Luthra, Shri Nitin Gadkari, Priyanshu Painyuli, 
                      Medha Deshmukh Bhaskaran, Subodh Bhave, Lt. Gen. Vinod Bhatia (Retd.), Mohan Savarkar and more, 
                      covering military strategy, tech innovation, cinema, arts, societal impact, and entrepreneurship.
                      </p>
                       <p>VishwaConclave is more than a stage, it’s a platform to engage deeply, reflect, and connect with experts, 
                        turning insights into purposeful action while enjoying a truly unique event experience.
                      </p>
                     </div>
                      </div>
                      </div>

                {/* ---------------- FORUM ---------------- */}
                <div className="event-card group transition-all duration-500 ease-in-out">
                  <div className="event-image">
                    <button
                      className="nav-btn left"
                      onClick={() => setForumIndex((prev) => prev - 1)}
                    >
                      ‹
                    </button>

                    <div className="carousel-wrapper">
                  <motion.div
                    className="carousel-track"
                    animate={{ x: `-${forumIndex * 100}%` }}
                    transition={
                      isAnimating
                        ? { type: "tween", ease: "easeInOut", duration: 0.6 }
                        : { duration: 0 }
                    }
                    onUpdate={() => setIsAnimating(true)}
                    onAnimationComplete={handleTransitionEnd}
                  >
                    {extendedForumImages.map((img: string, i: number) => (
                      <img
                        key={i}
                        src={img}
                        alt="VishwaForum"
                        className="carousel-image"
                      />
                    ))}
                  </motion.div>
                </div>
                    <button
                      className="nav-btn right"
                      onClick={() => setForumIndex((prev) => prev + 1)}
                    >
                      ›
                    </button>
                  </div>

                  <div className="event-info">
                  <h3>VishwaForum</h3>
                  <h4>Empowering Minds Through Dialogue</h4>

                  <div className="expand-content">
                    <p>
                      VishwaForum is an event under VishwaConclave organized by the students of Vishwakarma Institute of Technology, 
                      Pune, bringing together distinguished personalities from diplomacy, defense, technology, arts, and entrepreneurship.
                       It provides students the opportunity to engage directly with leaders, ask questions, and gain actionable insights.
                    </p>
                    <p>
                      Past editions have featured renowned speakers such as Kiran Khalap, Gashmeer Mahajani, Dr. Durgesh Tripathi, Bela Shende, 
                      Kirti Bihade, and many more. These experts have shared their experiences, knowledge, and guidance on emerging trends, leadership,
                       creativity, innovation, and societal impact. Alongside the sessions, the event also features a curated event experience segment and
                        exclusive merchandise, adding to the vibrancy and memorability of the day.
                    </p>

                    <p>
                      By emphasizing dialogue, reflection, and mentorship, VishwaForum enables participants to connect meaningfully with thought
                       leaders and translate their insights into purposeful action continuing the ethos of curiosity, learning, and engagement 
                       established by VishwaConclave.
                    </p>
                  </div>
                </div>
                  </div>
                </div>
              </div>
            
          </section>

          {/* ---------------- DOMAINS ---------------- */}
          <section className="section domains-wrapper" id="domains">
            <div className="domains-heading-container">
              <h2 className="domains-heading">
  <span className="gold-gradient">Domains</span>
</h2>
            </div>

            {domainsList.map((domain, index) => (
              <div className="domain-card" key={index}>
                <div className="glass-panel">
                  <h3>{domain}</h3>
                </div>
              </div>
            ))}
          </section>
        </main>
      </div>
    </>
  );
}