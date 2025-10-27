import { motion } from "motion/react";
import { Palette, FileText, Sparkles, BookOpen, DollarSign, Settings, Camera, Megaphone, TrendingUp, Video, Search, Handshake, Globe } from "lucide-react";

interface DomainsSectionProps {
  isVisible: boolean;
}

const domains = [
  // Row 1 - 4 items
  { name: "Aesthetics", description: "Visual design and creative direction", icon: Palette, color: "from-pink-100/60 to-pink-200/60" },
  { name: "Content", description: "Content creation and storytelling", icon: FileText, color: "from-yellow-100/60 to-yellow-200/60" },
  { name: "Creatives", description: "Artistic and creative solutions", icon: Sparkles, color: "from-purple-100/60 to-purple-200/60" },
  { name: "Curation", description: "Content and experience curation", icon: BookOpen, color: "from-teal-100/60 to-teal-200/60" },
  
  // Row 2 - 5 items
  { name: "Finance", description: "Financial planning and management", icon: DollarSign, color: "from-green-100/60 to-green-200/60" },
  { name: "General Execution", description: "Project management and execution", icon: Settings, color: "from-blue-100/60 to-blue-200/60" },
  { name: "Media", description: "Media production and management", icon: Camera, color: "from-orange-100/60 to-orange-200/60" },
  { name: "Outreach", description: "Community engagement and outreach", icon: Megaphone, color: "from-indigo-100/60 to-indigo-200/60" },
  { name: "Public Reach & Branding", description: "Brand building and public relations", icon: TrendingUp, color: "from-rose-100/60 to-rose-200/60" },
  
  // Row 3 - 4 items
  { name: "Production", description: "Event and content production", icon: Video, color: "from-cyan-100/60 to-cyan-200/60" },
  { name: "Research", description: "Research and analysis", icon: Search, color: "from-lime-100/60 to-lime-200/60" },
  { name: "Sponsorship", description: "Partnership and sponsorship management", icon: Handshake, color: "from-pink-100/60 to-pink-200/60" },
  { name: "Website", description: "Web development and digital presence", icon: Globe, color: "from-violet-100/60 to-violet-200/60" },
];

export function DomainsSection({ isVisible }: DomainsSectionProps) {
  return (
    <div className="absolute inset-0 w-full h-screen flex mt-36 items-center justify-center px-16 pt-20 pb-8 pointer-events-none">
      <div 
        className="pointer-events-auto" 
        style={{ 
          opacity: isVisible ? 1 : 0,
          visibility: isVisible ? 'visible' : 'hidden'
        }}
      >
        <div className="max-w-7xl w-full flex flex-col items-center gap-12">
          {/* Title - appears in center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: isVisible ? 1 : 0,
              scale: isVisible ? 1 : 0.8,
            }}
            transition={{
              duration: 0.8,
              delay: isVisible ? 1.5 : 0,
              ease: "easeOut",
            }}
            className="text-center"
          >
            <h2 className="text-white text-6xl">
              Our{" "}
              <span 
                className="text-yellow-400"
                style={{
                  textShadow: "0 0 30px rgba(250, 204, 21, 0.5)",
                }}
              >
                Domains
              </span>
            </h2>
            <div className="w-32 h-1 bg-yellow-400 mx-auto mt-3" />
          </motion.div>

          {/* Subtitle - appears in center */}
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{
              y: isVisible ? 0 : 50,
              opacity: isVisible ? 1 : 0,
            }}
            transition={{
              duration: 1,
              delay: isVisible ? 1.7 : 0,
              ease: "easeOut",
            }}
            className="text-white/80 text-xl text-center max-w-3xl"
          >
            Explore the diverse domains where our members contribute their expertise and passion
          </motion.p>

          {/* Domains Grid - slides from bottom */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{
              y: isVisible ? 0 : 100,
              opacity: isVisible ? 1 : 0,
            }}
            transition={{
              duration: 1,
              delay: isVisible ? 1.9 : 0,
              ease: "easeOut",
            }}
            className="w-full flex flex-col gap-4"
          >
            {/* Row 1 - 4 items */}
            <div className="grid top-0 absolute grid-cols-4 gap-4">
              {domains.slice(0, 4).map((domain, index) => {
                const Icon = domain.icon;
                return (
                  <div
                    key={index}
                    className={`bg-gradient-to-br ${domain.color} rounded-2xl p-6 flex flex-col items-center text-center gap-3 shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer`}
                  >
                    <div className="w-14 h-14 rounded-full bg-gray-800/10 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-7 h-7 text-gray-800" />
                    </div>
                    <h3 className="text-gray-800">{domain.name}</h3>
                    <p className="text-gray-700 text-sm">{domain.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Row 2 - 5 items */}
            <div className="grid grid-cols-5 gap-4">
              {domains.slice(4, 9).map((domain, index) => {
                const Icon = domain.icon;
                return (
                  <div
                    key={index + 4}
                    className={`bg-gradient-to-br ${domain.color} rounded-2xl p-6 flex flex-col items-center text-center gap-3 shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer`}
                  >
                    <div className="w-14 h-14 rounded-full bg-gray-800/10 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-7 h-7 text-gray-800" />
                    </div>
                    <h3 className="text-gray-800">{domain.name}</h3>
                    <p className="text-gray-700 text-sm">{domain.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Row 3 - 4 items */}
            <div className="grid grid-cols-4 gap-4">
              {domains.slice(9, 13).map((domain, index) => {
                const Icon = domain.icon;
                return (
                  <div
                    key={index + 9}
                    className={`bg-gradient-to-br ${domain.color} rounded-2xl p-6 flex flex-col items-center text-center gap-3 shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer`}
                  >
                    <div className="w-14 h-14 rounded-full bg-gray-800/10 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-7 h-7 text-gray-800" />
                    </div>
                    <h3 className="text-gray-800">{domain.name}</h3>
                    <p className="text-gray-700 text-sm">{domain.description}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
