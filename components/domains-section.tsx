import { Palette, FileText, Sparkles, BookOpen, DollarSign, Settings, Camera, Megaphone, TrendingUp, Video, Search, Handshake, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { useIsMobile } from './ui/use-mobile';
interface DomainsSectionProps {
  isVisible: boolean;
}



export function DomainsSection({ isVisible }: DomainsSectionProps) {
   if (!isVisible) return null;
  const isMobile = useIsMobile();
  
  const domains = [
    { 
      name: 'Aesthetics', 
      description: 'Visual design and creative direction',
      icon: Palette,
      color: 'bg-[#b8a6b8]'
    },
    { 
      name: 'Content', 
      description: 'Content creation and storytelling',
      icon: FileText,
      color: 'bg-[#c8c094]'
    },
    { 
      name: 'Creatives', 
      description: 'Artistic and creative solutions',
      icon: Sparkles,
      color: 'bg-[#a6a0b8]'
    },
    { 
      name: 'Curation', 
      description: 'Content and experience curation',
      icon: BookOpen,
      color: 'bg-[#7fa99e]'
    },
    { 
      name: 'Finance', 
      description: 'Financial planning and management',
      icon: DollarSign,
      color: 'bg-[#94a894]'
    },
    { 
      name: 'General Execution', 
      description: 'Project management and execution',
      icon: Settings,
      color: 'bg-[#8491a8]'
    },
    { 
      name: 'Media', 
      description: 'Media production and management',
      icon: Camera,
      color: 'bg-[#a89888]'
    },
    { 
      name: 'Outreach', 
      description: 'Community engagement and outreach',
      icon: Megaphone,
      color: 'bg-[#8a8aa8]'
    },
    { 
      name: 'Public Reach & Branding', 
      description: 'Brand building and public relations',
      icon: TrendingUp,
      color: 'bg-[#b8949e]'
    },
    { 
      name: 'Production', 
      description: 'Event and content production',
      icon: Video,
      color: 'bg-[#7fa8a8]'
    },
    { 
      name: 'Research', 
      description: 'Research and analysis',
      icon: Search,
      color: 'bg-[#a8a888]'
    },
    { 
      name: 'Sponsorship', 
      description: 'Partnership and sponsorship management',
      icon: Handshake,
      color: 'bg-[#a68aa8]'
    },
    { 
      name: 'Website', 
      description: 'Web development and digital presence',
      icon: Globe,
      color: 'bg-[#7a8aa8]'
    }
  ];

  return (
    <div className="absolute top-20 inset-0 w-full h-screen overflow-y-auto bg-black z-40">
      <div className="relative px-4 md:px-8 py-12">
        {/* Title at Top */}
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
          className="text-center mb-8 md:mb-16"
        >
          <h1 className="text-4xl md:text-6xl mb-4">
            Our <span className="text-yellow-500 relative">
              Domains
              <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-500" />
            </span>
          </h1>
          <p className="text-gray-400 text-sm md:text-lg px-4">
            Explore the diverse domains where our members contribute their expertise and passion
          </p>
        </motion.div>

        {/* Domain Columns Layout */}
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
          className="flex justify-center items-center md:items-start gap-8 max-w-7xl mx-auto md:min-h-[600px]"
        >
          {isMobile ? (
            /* Mobile: Single column with all domains */
            <AnimatedColumn 
              domains={domains} 
              delay={0}
              offset={0}
            />
          ) : (
            /* Desktop: 5 columns with 3-2-3-2-3 pattern */
            <>
              {/* Column 1: 3 blocks */}
              <AnimatedColumn 
                domains={[domains[0], domains[1], domains[2]]} 
                delay={0}
                offset={0}
              />

              {/* Column 2: 2 blocks */}
              <AnimatedColumn 
                domains={[domains[3], domains[4]]} 
                delay={2}
                offset={100}
              />

              {/* Column 3: 3 blocks */}
              <AnimatedColumn 
                domains={[domains[5], domains[6], domains[7]]} 
                delay={4}
                offset={0}
              />

              {/* Column 4: 2 blocks */}
              <AnimatedColumn 
                domains={[domains[8], domains[9]]} 
                delay={6}
                offset={100}
              />

              {/* Column 5: 3 blocks */}
              <AnimatedColumn 
                domains={[domains[10], domains[11], domains[12]]} 
                delay={8}
                offset={0}
              />
            </>
          )}
        </motion.div>


      </div>
    </div>
  );
}

function AnimatedColumn({ 
  domains, 
  delay, 
  offset 
}: { 
  domains: Array<{ name: string; description: string; icon: any; color: string }>;
  delay: number;
  offset: number;
}) {
  // Duplicate domains for seamless loop
  const duplicatedDomains = [...domains, ...domains];
  
  // Calculate total height (each tile is 176px (h-44) + 16px gap)
  const tileHeight = 176 + 16;
  const totalHeight = domains.length * tileHeight;
  
  // For mobile with many domains, limit the visible height
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const visibleHeight = isMobile && domains.length > 5 ? 600 : totalHeight;
  
  return (
    <div 
      className="relative overflow-hidden w-full md:w-auto flex justify-center" 
      style={{ 
        height: `${visibleHeight}px`,
        marginTop: `${offset}px`
      }}
    >
      <motion.div
        className="flex flex-col gap-4"
        animate={{
          y: [-totalHeight, 0]
        }}
        transition={{
          duration: domains.length > 5 ? 25 : 15,
          repeat: Infinity,
          ease: "linear",
          delay: delay
        }}
      >
        {duplicatedDomains.map((domain, index) => (
          <DomainTile key={`${domain.name}-${index}`} domain={domain} />
        ))}
      </motion.div>
    </div>
  );
}

function DomainTile({ domain }: { domain: { name: string; description: string; icon: any; color: string } }) {
  const Icon = domain.icon;
  
  return (
    <div className={`${domain.color} rounded-3xl p-6 w-52 h-44 flex flex-col items-center justify-center text-center transition-transform hover:scale-105 cursor-pointer shadow-lg flex-shrink-0`}>
      <Icon size={32} className="text-gray-700 mb-2" />
      <h3 className="text-gray-900 mb-1">{domain.name}</h3>
      <p className="text-xs text-gray-700 line-clamp-2">{domain.description}</p>
    </div>
  );
}

