import { motion } from "motion/react";
import { Mail, Phone, MapPin, Instagram, Twitter, Youtube, Linkedin } from "lucide-react";

interface ContactSectionProps {
  isVisible: boolean;
}

export function ContactSection({ isVisible }: ContactSectionProps) {
  return (
    <div className="absolute inset-0 w-full min-h-screen flex items-center justify-center px-6 sm:px-8 md:px-16 pointer-events-none">
      <div
        className="pointer-events-auto w-full max-w-5xl"
        style={{
          opacity: isVisible ? 1 : 0,
          visibility: isVisible ? "visible" : "hidden",
        }}
      >
        <div className="flex flex-col items-center gap-8 sm:gap-10">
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
            <h2 className="text-white text-3xl sm:text-5xl lg:text-6xl font-semibold">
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
            <div className="w-20 sm:w-32 h-1 bg-yellow-400 mx-auto mt-3" />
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-3xl"
          >
            {/* Email */}
            <div className="flex flex-col items-center text-center gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300"
              style={{ backgroundColor: "rgba(139, 92, 167, 0.1)", borderColor: "rgba(139, 92, 167, 0.2)" }}
            >
              <Mail className="w-10 h-10 sm:w-12 sm:h-12 text-yellow-400" />
              <h4 className="text-white text-base sm:text-lg">Email</h4>
              <p className="text-white/70 text-sm sm:text-base break-words">
                contact@vishwaconclave.com
              </p>
            </div>

            {/* Phone */}
            <div className="flex flex-col items-center text-center gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300"
              style={{ backgroundColor: "rgba(139, 92, 167, 0.1)", borderColor: "rgba(139, 92, 167, 0.2)" }}
            >
              <Phone className="w-10 h-10 sm:w-12 sm:h-12 text-yellow-400" />
              <h4 className="text-white text-base sm:text-lg">Phone</h4>
              <p className="text-white/70 text-sm sm:text-base">+91 12345 67890</p>
            </div>

            {/* Location */}
            <div className="flex flex-col items-center text-center gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300"
              style={{ backgroundColor: "rgba(139, 92, 167, 0.1)", borderColor: "rgba(139, 92, 167, 0.2)" }}
            >
              <MapPin className="w-10 h-10 sm:w-12 sm:h-12 text-yellow-400" />
              <h4 className="text-white text-base sm:text-lg">Location</h4>
              <p className="text-white/70 text-sm sm:text-base">University Campus</p>
            </div>
          </motion.div>

          {/* Social Media */}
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
            className="flex flex-col items-center gap-4 sm:gap-6"
          >
            <h4 className="text-white text-lg sm:text-xl">Follow Us</h4>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {[
                { Icon: Instagram, href: "https://instagram.com" },
                { Icon: Twitter, href: "https://twitter.com" },
                { Icon: Youtube, href: "https://youtube.com" },
                { Icon: Linkedin, href: "https://linkedin.com" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-yellow-400 transition-colors duration-200 p-2 sm:p-3 rounded-full border border-white/20 hover:border-yellow-400"
                >
                  <Icon size={22} className="sm:w-6 sm:h-6" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
