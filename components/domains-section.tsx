import { motion } from 'motion/react';
import Image, { StaticImageData } from 'next/image';
import { useIsMobile } from './ui/use-mobile';

// Import domain card images
import AestheticsImg from '../assets/Cards_Domain/Aesthetics.PNG';
import ContentImg from '../assets/Cards_Domain/Content.PNG';
import CreativesImg from '../assets/Cards_Domain/Creatives.PNG';
import CurationImg from '../assets/Cards_Domain/Curation.PNG';
import FinanceImg from '../assets/Cards_Domain/Finance.PNG';
import GEImg from '../assets/Cards_Domain/GE.PNG';
import MediaImg from '../assets/Cards_Domain/Media.PNG';
import POImg from '../assets/Cards_Domain/PO.PNG';
import PRBImg from '../assets/Cards_Domain/PRB.PNG';
import ProdImg from '../assets/Cards_Domain/Prod.PNG';
import ResearchImg from '../assets/Cards_Domain/Research.PNG';
import SponsImg from '../assets/Cards_Domain/Spons.PNG';
import WebImg from '../assets/Cards_Domain/Web.PNG';

interface DomainsSectionProps {
  isVisible: boolean;
}

type DomainCard = {
  name: string;
  image: StaticImageData;
};



export function DomainsSection({ isVisible }: DomainsSectionProps) {
   if (!isVisible) return null;
  const isMobile = useIsMobile();
  
  const domains: DomainCard[] = [
    {
      name: 'Aesthetics',
      image: AestheticsImg,
    },
    {
      name: 'Content',
      image: ContentImg,
    },
    {
      name: 'Creatives',
      image: CreativesImg,
    },
    {
      name: 'Curation',
      image: CurationImg,
    },
    {
      name: 'Finance',
      image: FinanceImg,
    },
    {
      name: 'General Execution',
      image: GEImg,
    },
    {
      name: 'Media',
      image: MediaImg,
    },
    {
      name: 'Outreach',
      image: POImg,
    },
    {
      name: 'Public Reach & Branding',
      image: PRBImg,
    },
    {
      name: 'Production',
      image: ProdImg,
    },
    {
      name: 'Research',
      image: ResearchImg,
    },
    {
      name: 'Sponsorship',
      image: SponsImg,
    },
    {
      name: 'Website',
      image: WebImg,
    },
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
          <p className="text-white text-sm md:text-lg px-4">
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
  domains: DomainCard[];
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

function DomainTile({ domain }: { domain: DomainCard }) {
  return (
    <div className="relative rounded-3xl overflow-hidden w-52 h-44 transition-transform hover:scale-105 cursor-pointer shadow-lg flex-shrink-0">
      <Image
        src={domain.image}
        alt={`${domain.name} domain card`}
        width={208}
        height={176}
        className="h-full w-full object-cover"
        sizes="208px"
      />
    </div>
  );
}
