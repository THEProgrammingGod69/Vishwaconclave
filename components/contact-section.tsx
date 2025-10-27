import { motion } from "motion/react";
import { Mail, Phone, MapPin, Instagram, Twitter, Youtube, Linkedin } from "lucide-react";

interface ContactSectionProps {
  isVisible: boolean;
}

export function ContactSection({ isVisible }: ContactSectionProps) {
  return (
    <div className="absolute inset-0 w-full h-screen flex items-center justify-center px-16 pointer-events-none">
      <div 
        className="pointer-events-auto max-w-4xl w-full" 
        style={{ 
          opacity: isVisible ? 1 : 0,
          visibility: isVisible ? 'visible' : 'hidden'
        }}
      >
        <div className="flex flex-col items-center gap-8">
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
            <h2 className="text-white text-6xl">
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
            <div className="w-32 h-1 bg-yellow-400 mx-auto mt-3" />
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
            className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-3xl"
          >
            {/* Email */}
            <div className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300" style={{ backgroundColor: 'rgba(139, 92, 167, 0.1)', borderColor: 'rgba(139, 92, 167, 0.2)' }}>
              <Mail className="w-12 h-12 text-yellow-400" />
              <h4 className="text-white text-lg">Email</h4>
              <p className="text-white/70">contact@vishwaconclave.com</p>
            </div>

            {/* Phone */}
            <div className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300" style={{ backgroundColor: 'rgba(139, 92, 167, 0.1)', borderColor: 'rgba(139, 92, 167, 0.2)' }}>
              <Phone className="w-12 h-12 text-yellow-400" />
              <h4 className="text-white text-lg">Phone</h4>
              <p className="text-white/70">+91 12345 67890</p>
            </div>

            {/* Location */}
            <div className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl border-2 hover:border-yellow-500/80 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300" style={{ backgroundColor: 'rgba(139, 92, 167, 0.1)', borderColor: 'rgba(139, 92, 167, 0.2)' }}>
              <MapPin className="w-12 h-12 text-yellow-400" />
              <h4 className="text-white text-lg">Location</h4>
              <p className="text-white/70">University Campus</p>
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
            className="flex flex-col items-center gap-6"
          >
            <h4 className="text-white text-xl">Follow Us</h4>
            <div className="flex gap-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-yellow-400 transition-colors duration-200 p-3 rounded-full border border-white/20 hover:border-yellow-400">
                <Instagram size={24} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-yellow-400 transition-colors duration-200 p-3 rounded-full border border-white/20 hover:border-yellow-400">
                <Twitter size={24} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-yellow-400 transition-colors duration-200 p-3 rounded-full border border-white/20 hover:border-yellow-400">
                <Youtube size={24} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-yellow-400 transition-colors duration-200 p-3 rounded-full border border-white/20 hover:border-yellow-400">
                <Linkedin size={24} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}