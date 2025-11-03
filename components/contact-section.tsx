import { motion } from "motion/react";
import { Mail, Phone, MapPin, Instagram, Twitter, Youtube, Linkedin } from "lucide-react";

interface ContactSectionProps {
  isVisible: boolean;
}

export function ContactSection({ isVisible }: ContactSectionProps) {
  return (
    <div className="absolute inset-0 w-full h-screen overflow-y-auto px-4 sm:px-6 md:px-8 pointer-events-none">
      <div
        className="pointer-events-auto w-full max-w-5xl mx-auto"
        style={{
          opacity: isVisible ? 1 : 0,
          visibility: isVisible ? "visible" : "hidden",
        }}
      >
        {/* CHANGE 1: Increased padding to push "Contact Us" down.
          Changed `py-12 sm:py-20`
          to      `pt-24 pb-12 sm:pt-32 sm:pb-20`
        */}
        <div className="flex flex-col items-center gap-3 sm:gap-4 pt-24 pb-12 sm:pt-32 sm:pb-20">
          {/* Title */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{
              y: isVisible ? 0 : -50,
              opacity: isVisible ? 1 : 0,
            }}
            transition={{
              duration: 1,
              delay: isVisible ? 1.5 : 0,
              ease: "easeOut",
            }}
            className="text-center"
          >
            <h2 className="text-white text-2xl sm:text-4xl lg:text-5xl font-semibold">
              Contact{" "}
              <span
                className="text-yellow-400"
                style={{
                  textShadow: "0 0 30px rgba(250, 204, 21, 0.5)",
                }}
              >
                Us
              </span>
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-yellow-400 mx-auto mt-2" />
          </motion.div>

          {/* Contact Info */}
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
            className="flex flex-col lg:flex-row gap-3 lg:gap-6 w-full max-w-6xl"
          >
            {/* Left Side - Email and Location */}
            <div className="flex-1 flex flex-col gap-3">
              {/* Email Card (No changes) */}
              <div className="group">
                <div className="relative p-3 sm:p-4 rounded-xl backdrop-blur-md border border-white/10 hover:border-yellow-400/50 transition-all duration-500 overflow-hidden"
                  style={{ 
                    background: "linear-gradient(135deg, rgba(139, 92, 167, 0.15) 0%, rgba(75, 0, 130, 0.1) 100%)",
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 flex flex-col items-center text-center gap-2 sm:gap-3">
                    <div className="p-2 rounded-lg bg-yellow-400/10 group-hover:bg-yellow-400/20 transition-colors duration-300">
                      <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-400" />
                    </div>
                    <div>
                      <h4 className="text-white text-base sm:text-lg font-semibold mb-1">Email</h4>
                      <p className="text-white/80 text-sm sm:text-base break-words">
                        vishwaconclave@vit.edu
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Card (No changes) */}
              <div className="group">
                <div className="relative p-3 sm:p-4 rounded-xl backdrop-blur-md border border-white/10 hover:border-yellow-400/50 transition-all duration-500 overflow-hidden"
                  style={{ 
                    background: "linear-gradient(135deg, rgba(139, 92, 167, 0.15) 0%, rgba(75, 0, 130, 0.1) 100%)",
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 flex flex-col items-center text-center gap-2 sm:gap-3">
                    <div className="p-2 rounded-lg bg-yellow-400/10 group-hover:bg-yellow-400/20 transition-colors duration-300">
                      <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-400" />
                    </div>
                    <div>
                      <h4 className="text-white text-base sm:text-lg font-semibold mb-1">Location</h4>
                      <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                        Vishwakarma Institute of Technology, Bibwewadi, Pune
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Phone Card */}
            <div className="flex-1 group">
              <div className="relative p-3 sm:p-4 rounded-xl backdrop-blur-md border border-white/10 hover:border-yellow-400/50 transition-all duration-500 overflow-hidden h-full"
                style={{ 
                  background: "linear-gradient(135deg, rgba(139, 92, 167, 0.15) 0%, rgba(75, 0, 130, 0.1) 100%)",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex flex-col items-center text-center gap-2 sm:gap-3 h-full">
                  <div className="p-2 rounded-lg bg-yellow-400/10 group-hover:bg-yellow-400/20 transition-colors duration-300">
                    <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-400" />
                  </div>
                  <div className="flex-1 "> {/* Added w-full */}
                    <h4 className="text-white text-base sm:text-lg font-semibold mb-2">Phone</h4>
                    {/* CHANGE 2: Replaced `space-y-3` with a grid.
                      `grid grid-cols-2` = 2 columns on mobile
                      `lg:grid-cols-1` = 1 column on large screens
                      `gap-3` = spacing for grid
                    */}
                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 text-white/80">
                      {/* CHANGE 3: Changed item layout.
                        `flex-col` = name above number (mobile)
                        `lg:flex-row` = name beside number (large screen)
                      */}
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 p-2 rounded-lg bg-white/5">
                        <span className="text-xs sm:text-sm font-medium text-yellow-400">Krishna Vyas</span>
                        <span className="text-sm sm:text-base font-medium">+91 73979 25606</span>
                      </div>
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 p-2 rounded-lg bg-white/5">
                        <span className="text-xs sm:text-sm font-medium text-yellow-400">Sharan Gujarathi</span>
                        <span className="text-sm sm:text-base font-medium">+91 75883 25838</span>
                      </div>
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 p-2 rounded-lg bg-white/5">
                        <span className="text-xs sm:text-sm font-medium text-yellow-400">Gauravi Kadam</span>
                        <span className="text-sm sm:text-base font-medium">+91 74983 87282</span>
                      </div>
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 p-2 rounded-lg bg-white/5">
                        <span className="text-xs sm:text-sm font-medium text-yellow-400">Neel Sahasrabudhe</span>
                        <span className="text-sm sm:text-base font-medium">+91 91759 52446</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Social Media (No changes) */}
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
            className="flex flex-col  items-center gap-2"
          >
            <h2 className="text-white text-2xl sm:text-4xl lg:text-5xl font-semibold">
              Follow {" "}
              <span
                className="text-yellow-400"
                style={{
                  textShadow: "0 0 30px rgba(250, 204, 21, 0.5)",
                }}
              >
                Us
              </span>
            </h2>
            <div className="flex justify-center gap-8">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/vishwaconclave/" },
                { Icon: Twitter, href: "https://x.com/vishwaconclave" },
                { Icon: Youtube, href: "https://www.youtube.com/@vishwaconclave1448" },
                { Icon: Linkedin, href: "https://www.linkedin.com/company/vishwaconclave/posts/?feedView=all" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-yellow-400 transition-colors duration-200 p-1.5 rounded-full border border-white/20 hover:border-yellow-400"
                >
                  <Icon size={28} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}