import { Users, Lightbulb, Target, Calendar, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import bgImage from '@/public/images/VC_team.jpg';
import vishwaForumLogo from 'figma:asset/25445d2ae492247815aaac8938722416c1bfb9c2.png';
import vishwaConclaveLogo from 'figma:asset/9059c01cddd45efb5a6b84d15ecc820964ace997.png';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Dialog, DialogContent, DialogTitle } from './ui/dialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

interface AboutSectionProps {
  isVisible: boolean;
}

export default function AboutSection({ isVisible }: AboutSectionProps) {
  const [expandedForum, setExpandedForum] = useState(false);
  const [expandedConclave, setExpandedConclave] = useState(false);

  const pillars = [
    {
      name: 'Community',
      description: 'Building connections across disciplines',
      icon: Users,
    },
    {
      name: 'Innovation',
      description: 'Fostering creative thinking and solutions',
      icon: Lightbulb,
    },
    {
      name: 'Impact',
      description: 'Creating meaningful change together',
      icon: Target,
    }
  ];

  const forumImages = [
    'https://images.unsplash.com/photo-1760965254674-0a3ab2e43d5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwZXZlbnQlMjBjcm93ZHxlbnwxfHx8fDE3NjE1NDQ4OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1675716921224-e087a0cca69a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG5ldHdvcmtpbmclMjBldmVudHxlbnwxfHx8fDE3NjE1NDEyNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1739854711158-d4dee8460f35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3J1bSUyMGRpc2N1c3Npb24lMjBwYW5lbHxlbnwxfHx8fDE3NjE2Mjg1MjB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  ];

  const conclaveImages = [
    'https://images.unsplash.com/photo-1759456629213-3db5a7bb53ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwd29ya3Nob3AlMjBzZW1pbmFyfGVufDF8fHx8MTc2MTYyODUyMHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1761223976379-04c361d3068a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbm5vdmF0aW9uJTIwdGVjaG5vbG9neSUyMGV2ZW50fGVufDF8fHx8MTc2MTYyODUyMXww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1638476468947-95cf6db9c14e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2FkZW1pYyUyMGNvbmZlcmVuY2UlMjBoYWxsfGVufDF8fHx8MTc2MTYyODUyMXww&ixlib=rb-4.1.0&q=80&w=1080'
  ];

  if (!isVisible) return null;

  return (
      <div className="absolute top-20 inset-0 w-full h-screen overflow-y-auto bg-black z-40">
      <div className="relative min-h-screen">
        {/* Background Image */}
       

        {/* Background Logo */}
       

        {/* Main Content Container */}
        <div className="relative z-10 px-4 md:px-8 py-12">
          {/* Center Content - Title and Description */}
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
            className="text-center max-w-3xl mx-auto mb-8 md:mb-16"
          >
            <h1 className="text-4xl md:text-6xl mb-6 md:mb-8">
              About <span className="text-yellow-500 relative" style={{ fontFamily: "Times New Roman, serif" }}>
                VishwaConclave
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-500" />
              </span>
            </h1>
            
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                VishwaConclave is among India’s first truly multidisciplinary, student-centric conclaves, organized by the students of Vishwakarma Institute of Technology, Pune. Founded in 2019, it emerged as a bold initiative to foster meaningful conversations between students and eminent personalities across diverse fields. What began as a platform for dialogue has since grown into a stage for learning, inspiration, and impact, bringing together thinkers, leaders, and changemakers who share their experiences, insights, and wisdom with the next generation of innovators and leaders.
            </p>

          </motion.div>

          {/* Three Pillars Section */}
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
            className="max-w-5xl mx-auto mb-12 md:mb-16 px-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {/* Discourse Card */}
              <div className="rounded-xl p-6 md:p-8 flex flex-col items-center text-center gap-3 border border-purple-900/30 bg-gradient-to-b from-purple-950/15 to-black/40 backdrop-blur-sm hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300">
                <Users className="w-12 h-12 md:w-14 md:h-14 text-yellow-400 stroke-[1.5]" />
                <h4 className="text-white text-lg md:text-xl">Integrity</h4>
                <p className="text-gray-300 text-xs md:text-sm">
                  Anchored in honesty and accountability, our actions mirror our values: authentic, consistent, and dedicated to excellence.            
                </p>
              </div>

              {/* Integrity Card */}
              <div className="rounded-xl p-6 md:p-8 flex flex-col items-center text-center gap-3 border border-purple-900/30 bg-gradient-to-b from-purple-950/15 to-black/40 backdrop-blur-sm hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300">
                <Lightbulb className="w-12 h-12 md:w-14 md:h-14 text-yellow-400 stroke-[1.5]" />
                <h4 className="text-white text-lg md:text-xl">Discourse</h4>
                <p className="text-gray-300 text-xs md:text-sm">
                  Where ideas meet purpose. Fostering conversations that broaden perspective and ignite collective growth.ted to excellence.
                </p>
              </div>

              {/* Cognizance Card */}
              <div className="rounded-xl p-6 md:p-8 flex flex-col items-center text-center gap-3 border border-purple-900/30 bg-gradient-to-b from-purple-950/15 to-black/40 backdrop-blur-sm hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300">
                <Target className="w-12 h-12 md:w-14 md:h-14 text-yellow-400 stroke-[1.5]" />
                <h4 className="text-white text-lg md:text-xl">Cognizance</h4>
                <p className="text-gray-300 text-xs md:text-sm">
                  Guided by awareness and insight, we act deliberately. Understanding context and shaping ideas that make a difference.
                </p>
              </div>
            </div>
          </motion.div>
          {/* Our Events Title */}
<motion.div
  initial={{ y: 100, opacity: 0 }}
  animate={{ y: isVisible ? 0 : 100, opacity: isVisible ? 1 : 0 }}
  transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
  className="text-center mb-2 md:mb-4"
>
  <h1 className="text-4xl md:text-6xl mb-2 md:mb-4">
              Our <span className="text-yellow-500 relative">
                Events
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-500" />
              </span>
            </h1>
</motion.div>

          {/* VishwaForum and VishwaConclave Section - Side by Side */}
          <div className="max-w-7xl mx-auto mt-12 md:mt-12 mb-12 px-4">
            <motion.div

  initial={{ y: 100, opacity: 0 }}
  animate={{ y: isVisible ? 0 : 100, opacity: isVisible ? 1 : 0 }}
  transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
  className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start"
>


              {/* VishwaConclave Card */}
              <div className="group/conclave backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ease-in-out">
                {/* Carousel */}
                <div className="h-[350px] md:h-[350px] w-full relative overflow-hidden">
                  <Carousel className="w-full h-full" opts={{ duration: 100, loop: true }}>
                    <CarouselContent className="h-full">
                      {conclaveImages.map((image, index) => (
                        <CarouselItem key={index} className="h-full">
                          <div className="w-full h-[350px] relative bg-black">
                            <ImageWithFallback
                              src={image}
                              alt={`VishwaConclave event ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2 md:left-4 h-8 w-8 md:h-10 md:w-10" />
                    <CarouselNext className="right-2 md:right-4 h-8 w-8 md:h-10 md:w-10" />
                  </Carousel>
                </div>

                {/* Description */}
                <div className="p-6 bg-white/5 backdrop-blur-xl transition-all duration-500 ease-in-out">
                  <h2 className="text-xl md:text-2xl mb-2">
                    <span className="text-yellow-500">VishwaConclave</span>
                  </h2>
                  <p className="text-white mb-4 text-sm">Where Learning Meets Innovation</p>

                  {/* Desktop: first para visible, rest on hover */}
                  <div className="hidden md:block text-white leading-relaxed text-sm space-y-3">
                    <p>VishwaConclave, the student-led event by Vishwakarma Institute of Technology, Pune, brings together trailblazers from diplomacy, defense, technology, arts, and entrepreneurship. Beyond inspiring talks, it’s an immersive experience: interactive workshops, creative sessions, live band performances, high-tea, and exclusive event merchandise make every moment memorable.
                  </p>
                    {/* Collapsible extra text */}
                    <div className="max-h-0 overflow-hidden transition-[max-height] duration-500 ease-in-out md:group-hover/conclave:max-h-[1000px]">
                      <div className="opacity-0 translate-y-2 transition-all duration-500 ease-out md:group-hover/conclave:opacity-100 md:group-hover/conclave:translate-y-0 space-y-3">
                        <p>Past editions have hosted Retd. Vice Admiral Girish Luthra, Shri Nitin Gadkari, Priyanshu Painyuli, Medha Deshmukh Bhaskaran, Subodh Bhave, Lt. Gen. Vinod Bhatia (Retd.), Mohan Savarkar and more, covering military strategy, tech innovation, cinema, arts, societal impact, and entrepreneurship.</p>
                        <p>VishwaConclave is more than a stage, it’s a platform to engage deeply, reflect, and connect with experts, turning insights into purposeful action while enjoying a truly unique event experience.</p>
                      </div>
                    </div>
                  </div>

                  {/* Mobile: click-to-expand */}
                  <div className={`md:hidden ${!expandedConclave ? 'line-clamp-3' : ''}`}>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      VishwaConclave, the student-led event by Vishwakarma Institute of Technology, Pune, brings together trailblazers from diplomacy, defense, technology, arts, and entrepreneurship. Beyond inspiring talks, it’s an immersive experience: interactive workshops, creative sessions, live band performances, high-tea, and exclusive event merchandise make every moment memorable.
                    </p>
                    {expandedConclave && (
                      <div className="space-y-3 mt-3 text-gray-300 leading-relaxed text-sm">
                        <p>Past editions have hosted Retd. Vice Admiral Girish Luthra, Shri Nitin Gadkari, Priyanshu Painyuli, Medha Deshmukh Bhaskaran, Subodh Bhave, Lt. Gen. Vinod Bhatia (Retd.), Mohan Savarkar and more, covering military strategy, tech innovation, cinema, arts, societal impact, and entrepreneurship.</p>
                        <p>VishwaConclave is more than a stage, it’s a platform to engage deeply, reflect, and connect with experts, turning insights into purposeful action while enjoying a truly unique event experience.</p>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => setExpandedConclave(!expandedConclave)}
                    className="md:hidden mt-4 flex items-center gap-2 text-yellow-500 hover:text-yellow-400 transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10"
                  >
                    <span className="text-sm">{expandedConclave ? 'Show Less' : 'Show More'}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${expandedConclave ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>
              {/* VishwaForum Card */}
              <div className="group/forum backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ease-in-out">
                {/* Carousel */}
                <div className="h-[350px] md:h-[350px] w-full relative overflow-hidden">
                  <Carousel className="w-full h-full" opts={{ duration: 100, loop: true }}>
                    <CarouselContent className="h-full">
                      {forumImages.map((image, index) => (
                        <CarouselItem key={index} className="h-full">
                          <div className="w-full h-[350px] relative bg-black">
                            <ImageWithFallback
                              src={image}
                              alt={`VishwaForum event ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2 md:left-4 h-8 w-8 md:h-10 md:w-10" />
                    <CarouselNext className="right-2 md:right-4 h-8 w-8 md:h-10 md:w-10" />
                  </Carousel>
                </div>

                {/* Description */}
                <div className="p-6 bg-white/5 backdrop-blur-xl transition-all duration-500 ease-in-out">
                  <h2 className="text-xl md:text-2xl mb-2">
                    <span className="text-yellow-500">VishwaForum</span>
                  </h2>
                  <p className="text-white mb-4 text-sm">Empowering Minds Through Dialogue</p>

                  {/* Desktop */}
                  <div className="hidden md:block text-white leading-relaxed text-sm space-y-3">
                    <p>
                      VishwaForum is an event under VishwaConclave organized by the students of Vishwakarma Institute of Technology, Pune, bringing together distinguished personalities from diplomacy, defense, technology, arts, and entrepreneurship. It provides students the opportunity to engage directly with leaders, ask questions, and gain actionable insights.
                    </p>
                    <div className="max-h-0 overflow-hidden transition-[max-height] duration-500 ease-in-out md:group-hover/forum:max-h-[1000px]">
                      <div className="opacity-0 translate-y-2 transition-all duration-500 ease-out md:group-hover/forum:opacity-100 md:group-hover/forum:translate-y-0 space-y-3">
                        <p>Past editions have featured renowned speakers such as Kiran Khalap, Gashmeer Mahajani, Dr. Durgesh Tripathi, Bela Shende, Kirti Bihade, and many more. These experts have shared their experiences, knowledge, and guidance on emerging trends, leadership, creativity, innovation, and societal impact. Alongside the sessions, the event also features a curated event experience segment and exclusive merchandise, adding to the vibrancy and memorability of the day.
                        </p>
                        <p>By emphasizing dialogue, reflection, and mentorship, VishwaForum enables participants to connect meaningfully with thought leaders and translate their insights into purposeful action continuing the ethos of curiosity, learning, and engagement established by VishwaConclave.</p>
                      </div>
                    </div>
                  </div>

                  {/* Mobile */}
                  <div className={`md:hidden ${!expandedForum ? 'line-clamp-3' : ''}`}>
                    <p className="text-gray-300 leading-relaxed text-sm">
                       VishwaForum is an event under VishwaConclave organized by the students of Vishwakarma Institute of Technology, Pune, bringing together distinguished personalities from diplomacy, defense, technology, arts, and entrepreneurship. It provides students the opportunity to engage directly with leaders, ask questions, and gain actionable insights.
                    </p>
                    {expandedForum && (
                      <div className="space-y-3 mt-3 text-gray-300 leading-relaxed text-sm">
                        <p>Past editions have featured renowned speakers such as Kiran Khalap, Gashmeer Mahajani, Dr. Durgesh Tripathi, Bela Shende, Kirti Bihade, and many more. These experts have shared their experiences, knowledge, and guidance on emerging trends, leadership, creativity, innovation, and societal impact. Alongside the sessions, the event also features a curated event experience segment and exclusive merchandise, adding to the vibrancy and memorability of the day.
                        </p>
                        <p>By emphasizing dialogue, reflection, and mentorship, VishwaForum enables participants to connect meaningfully with thought leaders and translate their insights into purposeful action continuing the ethos of curiosity, learning, and engagement established by VishwaConclave.</p>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => setExpandedForum(!expandedForum)}
                    className="md:hidden mt-4 flex items-center gap-2 text-yellow-500 hover:text-yellow-400 transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10"
                  >
                    <span className="text-sm">{expandedForum ? 'Show Less' : 'Show More'}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${expandedForum ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
  );
}


function PillarCard({ pillar }: { pillar: { name: string; description: string; icon: any } }) {
  const Icon = pillar.icon;
  
  return (
    <div className="bg-white/5 border-2 border-white/10 rounded-2xl p-6 w-full md:w-64 h-auto md:h-56 flex flex-col items-center justify-center text-center transition-all hover:border-yellow-500/30 hover:shadow-lg hover:shadow-yellow-500/5 backdrop-blur-md">
      <Icon size={40} className="text-yellow-500 mb-3 md:mb-4" strokeWidth={2} />
      <h3 className="text-white mb-2">{pillar.name}</h3>
      <p className="text-sm text-gray-400 leading-relaxed">{pillar.description}</p>
    </div>
  );
} 