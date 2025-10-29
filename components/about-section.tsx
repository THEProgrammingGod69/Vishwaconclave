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
              About <span className="text-yellow-500 relative">
                VishwaConclave
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-500" />
              </span>
            </h1>
            
            <p className="text-gray-300 text-sm md:text-lg mb-4 md:mb-6 px-4">
              Vishwa Conclave is a student centric, multidisciplinary committee that brings together experts from diverse fields.
            </p>
            
            <p className="text-gray-300 text-sm md:text-lg px-4">
              Through its two flagship annual events, VishwaForum and VishwaConclave, it offers students a platform for learning, inspiration, and exploration.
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
            className="max-w-5xl mx-auto mb-12 md:mb-20 px-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {/* Community Card */}
              <div className="rounded-xl p-6 md:p-8 flex flex-col items-center text-center gap-3 border border-purple-900/30 bg-gradient-to-b from-purple-950/15 to-black/40 backdrop-blur-sm hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300">
                <Users className="w-12 h-12 md:w-14 md:h-14 text-yellow-400 stroke-[1.5]" />
                <h4 className="text-white text-lg md:text-xl">Community</h4>
                <p className="text-gray-300 text-xs md:text-sm">
                  Building connections across disciplines
                </p>
              </div>

              {/* Innovation Card */}
              <div className="rounded-xl p-6 md:p-8 flex flex-col items-center text-center gap-3 border border-purple-900/30 bg-gradient-to-b from-purple-950/15 to-black/40 backdrop-blur-sm hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300">
                <Lightbulb className="w-12 h-12 md:w-14 md:h-14 text-yellow-400 stroke-[1.5]" />
                <h4 className="text-white text-lg md:text-xl">Innovation</h4>
                <p className="text-gray-300 text-xs md:text-sm">
                  Fostering creative thinking and solutions
                </p>
              </div>

              {/* Impact Card */}
              <div className="rounded-xl p-6 md:p-8 flex flex-col items-center text-center gap-3 border border-purple-900/30 bg-gradient-to-b from-purple-950/15 to-black/40 backdrop-blur-sm hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300">
                <Target className="w-12 h-12 md:w-14 md:h-14 text-yellow-400 stroke-[1.5]" />
                <h4 className="text-white text-lg md:text-xl">Impact</h4>
                <p className="text-gray-300 text-xs md:text-sm">
                  Creating meaningful change together
                </p>
              </div>
            </div>
          </motion.div>

          {/* VishwaForum Section */}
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
            className="max-w-6xl mx-auto mt-12 md:mt-24 mb-12 px-4"
          >
            <div className="group backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ease-in-out">
              {/* Carousel */}
              <div className="h-[350px] md:h-[500px] w-full relative bg-black overflow-hidden">
                <Carousel 
                  className="w-full h-full" 
                  opts={{
                    duration: 100,
                    loop: true
                  }}
                >
                  <CarouselContent className="h-full">
                    {forumImages.map((image, index) => (
                      <CarouselItem key={index} className="h-full">
                        <div className="w-full h-full relative bg-black">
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
              <div className="p-6 md:p-8 bg-white/5 backdrop-blur-xl transition-all duration-500 ease-in-out">
                <h2 className="text-2xl md:text-3xl mb-2">
                  <span className="text-yellow-500">VishwaForum</span>
                </h2>
                <p className="text-gray-400 mb-4 md:mb-6 text-sm md:text-base">Empowering Minds Through Dialogue</p>
                
                {/* Desktop: Show first paragraph, expand on hover */}
                <div className="hidden md:block text-gray-300 leading-relaxed text-sm md:text-base space-y-3 md:space-y-4">
                  <p>
                    VishwaForum is a distinguished platform designed to foster intellectual discourse and meaningful conversations among students, professionals, and thought leaders. Our forum creates an environment where diverse perspectives converge to explore contemporary issues, emerging trends, and innovative solutions.
                  </p>
                  
                  {/* Additional paragraphs - hidden by default, visible on hover */}
                  <div className="max-h-0 overflow-hidden group-hover:max-h-[1000px] transition-all duration-500 ease-in-out space-y-3 md:space-y-4">
                    <p>
                      Each session of VishwaForum brings together expert panelists from various fields who share their insights, experiences, and expertise on carefully curated topics. From technology and innovation to social issues and global challenges, our forums cover a wide spectrum of subjects that matter to today's generation.
                    </p>
                    
                    <p>
                      What sets VishwaForum apart is its interactive format that encourages active participation from the audience. Attendees have the opportunity to engage directly with speakers, ask questions, and contribute to the discussions. This dynamic exchange of ideas creates a rich learning experience that extends beyond traditional lectures.
                    </p>
                    
                    <p>
                      Whether you're seeking inspiration, looking to expand your network, or simply curious about different perspectives, VishwaForum offers a unique space for intellectual growth and meaningful connections. Join us in our mission to create a community of informed, engaged, and empowered individuals ready to make a difference.
                    </p>
                  </div>
                </div>

                {/* Mobile: with expandable functionality */}
                <div className={`md:hidden ${!expandedForum ? 'line-clamp-3' : ''}`}>
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    VishwaForum is a distinguished platform designed to foster intellectual discourse and meaningful conversations among students, professionals, and thought leaders. Our forum creates an environment where diverse perspectives converge to explore contemporary issues, emerging trends, and innovative solutions.
                  </p>
                  
                  {expandedForum && (
                    <div className="space-y-3 mt-3 text-gray-300 leading-relaxed text-sm md:text-base">
                      <p>
                        Each session of VishwaForum brings together expert panelists from various fields who share their insights, experiences, and expertise on carefully curated topics. From technology and innovation to social issues and global challenges, our forums cover a wide spectrum of subjects that matter to today's generation.
                      </p>
                      
                      <p>
                        What sets VishwaForum apart is its interactive format that encourages active participation from the audience. Attendees have the opportunity to engage directly with speakers, ask questions, and contribute to the discussions. This dynamic exchange of ideas creates a rich learning experience that extends beyond traditional lectures.
                      </p>
                      
                      <p>
                        Whether you're seeking inspiration, looking to expand your network, or simply curious about different perspectives, VishwaForum offers a unique space for intellectual growth and meaningful connections. Join us in our mission to create a community of informed, engaged, and empowered individuals ready to make a difference.
                      </p>
                    </div>
                  )}
                </div>

                {/* Show More Button - Mobile Only */}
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

          {/* VishwaConclave Section */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{
              y: isVisible ? 0 : 100,
              opacity: isVisible ? 1 : 0,
            }}
            transition={{
              duration: 1,
              delay: isVisible ? 2.7 : 0,
              ease: "easeOut",
            }}
            className="max-w-6xl mx-auto mb-12 px-4"
          >
            <div className="group backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ease-in-out">
              {/* Carousel */}
              <div className="h-[350px] md:h-[500px] w-full relative bg-black overflow-hidden">
                <Carousel 
                  className="w-full h-full" 
                  opts={{
                    duration: 100,
                    loop: true
                  }}
                >
                  <CarouselContent className="h-full">
                    {conclaveImages.map((image, index) => (
                      <CarouselItem key={index} className="h-full">
                        <div className="w-full h-full relative bg-black">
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
              <div className="p-6 md:p-8 bg-white/5 backdrop-blur-xl transition-all duration-500 ease-in-out">
                <h2 className="text-2xl md:text-3xl mb-2">
                  <span className="text-yellow-500">VishwaConclave</span>
                </h2>
                <p className="text-gray-400 mb-4 md:mb-6 text-sm md:text-base">Where Learning Meets Innovation</p>
                
                {/* Desktop: Show first paragraph, expand on hover */}
                <div className="hidden md:block text-gray-300 leading-relaxed text-sm md:text-base space-y-3 md:space-y-4">
                  <p>
                    VishwaConclave is our flagship annual event that represents the pinnacle of student engagement and learning. This comprehensive gathering brings together the brightest minds, industry leaders, and passionate learners for an immersive experience spanning multiple days of workshops, seminars, panel discussions, and networking opportunities.
                  </p>
                  
                  {/* Additional paragraphs - hidden by default, visible on hover */}
                  <div className="max-h-0 overflow-hidden group-hover:max-h-[1000px] transition-all duration-500 ease-in-out space-y-3 md:space-y-4">
                    <p>
                      The conclave features a carefully designed program that covers cutting-edge topics across various disciplines. From hands-on workshops led by industry professionals to inspiring keynote sessions from renowned speakers, every element is crafted to provide maximum value to participants. Our workshops focus on practical skills development, ensuring that attendees leave with actionable knowledge they can immediately apply.
                    </p>
                    
                    <p>
                      Beyond the educational sessions, VishwaConclave serves as a powerful networking platform where students can connect with peers, mentors, and potential employers. The event attracts participants from diverse backgrounds, creating a melting pot of ideas, cultures, and perspectives. These connections often lead to collaborations, mentorships, and opportunities that extend far beyond the event itself.
                    </p>
                    
                    <p>
                      What truly distinguishes VishwaConclave is its holistic approach to student development. We don't just focus on academic or professional growth—we emphasize personal development, leadership skills, and social responsibility. Through interactive sessions, case study competitions, and cultural activities, participants experience comprehensive growth that prepares them for the challenges of tomorrow.
                    </p>
                    
                    <p>
                      Join us at VishwaConclave and be part of a transformative experience that will shape your future. Whether you're looking to enhance your skills, expand your network, or simply explore new horizons, this event promises to be a catalyst for your personal and professional journey.
                    </p>
                  </div>
                </div>

                {/* Mobile: with expandable functionality */}
                <div className={`md:hidden ${!expandedConclave ? 'line-clamp-3' : ''}`}>
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    VishwaConclave is our flagship annual event that represents the pinnacle of student engagement and learning. This comprehensive gathering brings together the brightest minds, industry leaders, and passionate learners for an immersive experience spanning multiple days of workshops, seminars, panel discussions, and networking opportunities.
                  </p>
                  
                  {expandedConclave && (
                    <div className="space-y-3 mt-3 text-gray-300 leading-relaxed text-sm md:text-base">
                      <p>
                        The conclave features a carefully designed program that covers cutting-edge topics across various disciplines. From hands-on workshops led by industry professionals to inspiring keynote sessions from renowned speakers, every element is crafted to provide maximum value to participants. Our workshops focus on practical skills development, ensuring that attendees leave with actionable knowledge they can immediately apply.
                      </p>
                      
                      <p>
                        Beyond the educational sessions, VishwaConclave serves as a powerful networking platform where students can connect with peers, mentors, and potential employers. The event attracts participants from diverse backgrounds, creating a melting pot of ideas, cultures, and perspectives. These connections often lead to collaborations, mentorships, and opportunities that extend far beyond the event itself.
                      </p>
                      
                      <p>
                        What truly distinguishes VishwaConclave is its holistic approach to student development. We don't just focus on academic or professional growth—we emphasize personal development, leadership skills, and social responsibility. Through interactive sessions, case study competitions, and cultural activities, participants experience comprehensive growth that prepares them for the challenges of tomorrow.
                      </p>
                      
                      <p>
                        Join us at VishwaConclave and be part of a transformative experience that will shape your future. Whether you're looking to enhance your skills, expand your network, or simply explore new horizons, this event promises to be a catalyst for your personal and professional journey.
                      </p>
                    </div>
                  )}
                </div>

                {/* Show More Button - Mobile Only */}
                <button
                  onClick={() => setExpandedConclave(!expandedConclave)}
                  className="md:hidden mt-4 flex items-center gap-2 text-yellow-500 hover:text-yellow-400 transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10"
                >
                  <span className="text-sm">{expandedConclave ? 'Show Less' : 'Show More'}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedConclave ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
          </motion.div>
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
