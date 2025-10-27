import { motion } from "motion/react";
import { Users, Lightbulb, Target } from "lucide-react";
import { useState, useEffect } from "react";

interface AboutSectionProps {
  isVisible: boolean;
}

const vcImages = [
  "/images/vc_team.jpg", "/images/vc_team.jpg", "/images/vc_team.jpg", "/images/vc_team.jpg",
  "/images/vc_team.jpg", "/images/vc_team.jpg", "/images/vc_team.jpg", "/images/vc_team.jpg"
];

const vfImages = [
  "/images/vc_team.jpg", "/images/vc_team.jpg", "/images/vc_team.jpg", "/images/vc_team.jpg",
  "/images/vc_team.jpg", "/images/vc_team.jpg", "/images/vc_team.jpg", "/images/vc_team.jpg"
];
export function AboutSection({ isVisible }: AboutSectionProps) {
  const [hoveredEvent, setHoveredEvent] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (hoveredEvent) {
      const interval = setInterval(() => {
        setCurrentImageIndex(prev => (prev + 1) % 8);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [hoveredEvent]);

  return (
    <>
    <div className="relative mt-20  w-full min-h-screen flex flex-col items-center justify-start px-16 overflow-y-auto">
      {/* Logo Background */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          opacity: isVisible ? 0.15 : 0,
          transition: "opacity 1s ease-out",
        }}
      >
        <img
          src={"\images\vc-logo.png"}
          alt="VC Logo"
          className="w-[800px] h-[800px] object-contain"
        />
      </div>

      <div
        className="pointer-events-auto max-w-4xl w-full"
        style={{
          opacity: isVisible ? 1 : 0,
          visibility: isVisible ? 'visible' : 'hidden'
        }}
      >
        <div className="flex flex-col items-center gap-8">
          {/* Content */}
          <div className="flex flex-col items-center gap-8 w-full">
            {/* Title - slides from right */}
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{
                x: isVisible ? 0 : "100%",
                opacity: isVisible ? 1 : 0,
              }}
              transition={{
                duration: 1,
                delay: isVisible ? 1.5 : 0,
                ease: "easeOut",
              }}
              className="text-center"
            >
              <h2 className="text-white text-6xl">
                About{" "}
                <span
                  className="text-yellow-400"
                  style={{
                    textShadow: "0 0 30px rgba(250, 204, 21, 0.5)",
                  }}
                >
                  VishwaConclave
                </span>
              </h2>
              <div className="w-32 h-1 bg-yellow-400 mx-auto mt-3" />
            </motion.div>

            {/* Description - slides from bottom */}
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{
                y: isVisible ? 0 : 100,
                opacity: isVisible ? 1 : 0,
              }}
              transition={{
                duration: 1,
                delay: isVisible ? 1.8 : 0,
                ease: "easeOut",
              }}
              className="space-y-4 text-center max-w-3xl"
            >
              <p className="text-white/80 text-xl leading-relaxed">
                Vishwa Conclave is a student centric, multidisciplinary committee that
                brings together experts from diverse fields.
              </p>
              <p className="text-white/80 text-xl leading-relaxed">
                Through its two flagship annual events, VishwaForum and VishwaConclave,
                it offers students a platform for learning, inspiration, and exploration.
              </p>
            </motion.div>

            {/* Cards - slide from bottom together */}
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{
                y: isVisible ? 0 : 100,
                opacity: isVisible ? 1 : 0,
              }}
              transition={{
                duration: 1,
                delay: isVisible ? 2.1 : 0,
                ease: "easeOut",
              }}
              className="grid grid-cols-3 gap-6 w-full max-w-4xl"
            >
              {/* Community Card */}
              <div className="rounded-2xl p-8 flex flex-col items-center text-center gap-4 border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 cursor-pointer" style={{ backgroundColor: 'rgba(139, 92, 167, 0.1)', borderColor: 'rgba(139, 92, 167, 0.2)' }}>
                <Users className="w-12 h-12 text-yellow-400" />
                <h4 className="text-white">Community</h4>
                <p className="text-white/70 text-sm">
                  Building connections across disciplines
                </p>
              </div>

              {/* Innovation Card */}
              <div className="rounded-2xl p-8 flex flex-col items-center text-center gap-4 border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 cursor-pointer" style={{ backgroundColor: 'rgba(139, 92, 167, 0.1)', borderColor: 'rgba(139, 92, 167, 0.2)' }}>
                <Lightbulb className="w-12 h-12 text-yellow-400" />
                <h4 className="text-white">Innovation</h4>
                <p className="text-white/70 text-sm">
                  Fostering creative thinking and solutions
                </p>
              </div>

              {/* Impact Card */}
              <div className="rounded-2xl p-8 flex flex-col items-center text-center gap-4 border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 cursor-pointer" style={{ backgroundColor: 'rgba(139, 92, 167, 0.1)', borderColor: 'rgba(139, 92, 167, 0.2)' }}>
                <Target className="w-12 h-12 text-yellow-400" />
                <h4 className="text-white">Impact</h4>
                <p className="text-white/70 text-sm">
                  Creating meaningful change together
                </p>
              </div>


            </motion.div>

          </div>


        </div>
      </div>
      {/* New Bottom Section */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{
          y: isVisible ? 0 : 100,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          duration: 1,
          delay: isVisible ? 2.4 : 0,
          ease: "easeOut",
        }}
        className="absolute top-full left-0 w-full h-screen pointer-events-auto px-16 mb-20 py-16"
      >
        <div className="grid mb-32 grid-cols-2 gap-8 max-w-4xl  mx-auto   ">
          {/* VishwaConclave Block */}
          <div
            className="relative rounded-2xl border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 cursor-pointer overflow-hidden"
            style={{
              backgroundColor: 'rgba(139, 92, 167, 0.1)',
              borderColor: 'rgba(139, 92, 167, 0.2)',
              height: '475px',
              backgroundImage: 'linear-gradient(135deg, rgba(139, 92, 167, 0.3), rgba(59, 130, 246, 0.2))'
            }}
            onMouseEnter={() => { setHoveredEvent('vc'); setCurrentImageIndex(0); }}
            onMouseLeave={() => setHoveredEvent(null)}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
              <img src="/images/VC_main.png" alt="" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-[#ffdb00] text-3xl font-bold mb-4">VishwaConclave</h3>
              <p className="text-white/90 text-lg leading-relaxed">
                Our flagship annual event bringing together thought leaders, innovators, and students for transformative discussions.
              </p>
            </div>
            

          </div>

          {/* VishwaForum Block */}
          <div
            className="relative rounded-2xl border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 cursor-pointer overflow-hidden"
            style={{
              backgroundColor: 'rgba(139, 92, 167, 0.1)',
              borderColor: 'rgba(139, 92, 167, 0.2)',
              height: '475px',
              backgroundImage: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 167, 0.2))'
            }}
            onMouseEnter={() => { setHoveredEvent('vf'); setCurrentImageIndex(0); }}
            onMouseLeave={() => setHoveredEvent(null)}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
              <img src="/images/VC_main.png" alt="" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-3xl font-bold text-[#ffdb00] mb-4">VishwaForum</h3>
              <p className="text-white/90 text-lg leading-relaxed">
                An interactive platform fostering dialogue between students and industry experts across diverse fields.
              </p>
            </div>
            

          </div>
        </div>
      </motion.div>
    </div>
    
    {/* Full Screen Hover Cards */}
    {hoveredEvent === 'vc' && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.95)' }}
      >
        <div className="w-4/5 h-4/5 flex rounded-2xl border-2 border-yellow-500/80 shadow-2xl shadow-yellow-500/30 overflow-hidden">
          <div className="w-1/2 relative">
            <img 
              src={vcImages[currentImageIndex]} 
              alt={`VC Image ${currentImageIndex + 1}`}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>
          <div className="w-1/2 p-12 flex flex-col justify-center">
            <h3 className="text-[#ffdb00] text-5xl font-bold mb-8" style={{ textShadow: '0 0 20px rgba(255, 219, 0, 0.5)' }}>VishwaConclave</h3>
            <p className="text-white/90 text-xl leading-relaxed mb-8">
              A premier multidisciplinary event that brings together industry leaders, academics, and students. Features keynote speeches, panel discussions, workshops, and networking opportunities across various fields including technology, business, arts, and social sciences.
            </p>
            <div className="text-yellow-300 text-lg">
              • 3-day flagship event<br/>
              • 50+ speakers & experts<br/>
              • Interactive workshops<br/>
              • Networking sessions
            </div>
          </div>
        </div>
      </motion.div>
    )}
    
    {hoveredEvent === 'vf' && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.95)' }}
      >
        <div className="w-4/5 h-4/5 flex rounded-2xl border-2 border-yellow-500/80 shadow-2xl shadow-yellow-500/30 overflow-hidden">
          <div className="w-1/2 relative">
            <img 
              src={vfImages[currentImageIndex]} 
              alt={`VF Image ${currentImageIndex + 1}`}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>
          <div className="w-1/2 p-12 flex flex-col justify-center">
            <h3 className="text-[#ffdb00] text-5xl font-bold mb-8" style={{ textShadow: '0 0 20px rgba(255, 219, 0, 0.5)' }}>VishwaForum</h3>
            <p className="text-white/90 text-xl leading-relaxed mb-8">
              An engaging platform that facilitates meaningful conversations between students and industry professionals. Features interactive sessions, Q&A panels, mentorship opportunities, and collaborative discussions on emerging trends and career guidance.
            </p>
            <div className="text-yellow-300 text-lg">
              • Interactive dialogue sessions<br/>
              • Industry expert panels<br/>
              • Career guidance workshops<br/>
              • Mentorship opportunities
            </div>
          </div>
        </div>
      </motion.div>
    )}
    </>
  );
}
