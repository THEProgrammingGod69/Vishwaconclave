"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useIsMobile } from "./ui/use-mobile";

interface DomainsSectionProps {
  isVisible: boolean;
}

type DomainCard = {
  name: string;
  image: string; // public path
};

export function DomainsSection({ isVisible }: DomainsSectionProps) {
  if (!isVisible) return null;

  const isMobile = useIsMobile();

  const domains: DomainCard[] = [
    { name: "Aesthetics", image: "/cards-domain/aesthetics.png" },
    { name: "Content", image: "/cards-domain/content.png" },
    { name: "Creatives", image: "/cards-domain/creatives.png" },
    { name: "Curation", image: "/cards-domain/curation.png" },
    { name: "Finance", image: "/cards-domain/finance.png" },
    { name: "General Execution", image: "/cards-domain/ge.png" },
    { name: "Media", image: "/cards-domain/media.png" },
    { name: "Outreach", image: "/cards-domain/po.png" },
    { name: "Public Reach & Branding", image: "/cards-domain/prb.png" },
    { name: "Production", image: "/cards-domain/prod.png" },
    { name: "Research", image: "/cards-domain/research.png" },
    { name: "Sponsorship", image: "/cards-domain/spons.png" },
    { name: "Website", image: "/cards-domain/web.png" },
  ];

  return (
    <div className="absolute top-20 inset-0 w-full h-screen overflow-y-auto bg-black z-40">
      <div className="relative px-4 md:px-8 py-12">
        {/* Title */}
        <motion.div
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: isVisible ? 0 : "100%", opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
          className="text-center mb-8 md:mb-16"
        >
          <h1 className="text-4xl md:text-6xl mb-4 text-white">
            Our{" "}
            <span className="text-yellow-500 relative">
              Domains
              <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-500" />
            </span>
          </h1>
          <p className="text-white text-sm md:text-lg px-4">
            Explore the diverse domains where our members contribute their expertise and passion
          </p>
        </motion.div>

        {/* Columns */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: isVisible ? 0 : 100, opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 1, delay: 1.9, ease: "easeOut" }}
          className="flex justify-center items-center md:items-start gap-8 max-w-7xl mx-auto"
        >
          {isMobile ? (
            <AnimatedColumn domains={domains} delay={0} offset={0} />
          ) : (
            <>
              <AnimatedColumn domains={domains.slice(0, 3)} delay={0} offset={0} />
              <AnimatedColumn domains={domains.slice(3, 5)} delay={2} offset={100} />
              <AnimatedColumn domains={domains.slice(5, 8)} delay={4} offset={0} />
              <AnimatedColumn domains={domains.slice(8, 10)} delay={6} offset={100} />
              <AnimatedColumn domains={domains.slice(10, 13)} delay={8} offset={0} />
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
  offset,
}: {
  domains: DomainCard[];
  delay: number;
  offset: number;
}) {
  const duplicatedDomains = [...domains, ...domains];
  const tileHeight = 176 + 16;
  const totalHeight = domains.length * tileHeight;

  return (
    <div
      className="relative overflow-hidden flex justify-center"
      style={{ height: `${totalHeight}px`, marginTop: `${offset}px` }}
    >
      <motion.div
        className="flex flex-col gap-4"
        animate={{ y: [-totalHeight, 0] }}
        transition={{
          duration: domains.length > 5 ? 25 : 15,
          repeat: Infinity,
          ease: "linear",
          delay,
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
    <div className="relative aspect-[4/3] w-52 rounded-3xl overflow-hidden">
      <Image
        src={domain.image}
        alt={`${domain.name} domain card`}
        fill
        className="object-contain p-4"
        sizes="208px"
      />
    </div>
  );
}
