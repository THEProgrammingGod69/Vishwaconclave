import { motion } from "motion/react";
import { Mail, Phone, MapPin, Instagram, Twitter, Youtube, Linkedin } from "lucide-react";
import emailjs from '@emailjs/browser';
import { useRef, useState } from "react";
import { Footer } from "./GlobalFooter";

interface ContactSectionProps {
  isVisible: boolean;
}

export function ContactSection({ isVisible }: ContactSectionProps) {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Note: Replace these with your actual EmailJS credentials
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current!, 'YOUR_PUBLIC_KEY')
      .then(() => {
        setStatus("success");
        form.current?.reset();
      }, (error) => {
        setStatus("error");
        console.error(error);
      }).finally(() => setIsSubmitting(false));
  };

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
            {/* Left Side - Email, Location Map, Custom GPT */}
            <div className="flex-1 flex flex-col gap-3 lg:gap-6">
              {/* Email Card */}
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

              {/* Location Map Placeholder Card */}
              <div className="group flex-1 min-h-[200px] sm:min-h-[250px]">
                <div className="relative p-2 rounded-xl backdrop-blur-md border border-white/10 hover:border-yellow-400/50 transition-all duration-500 overflow-hidden h-full"
                  style={{
                    background: "linear-gradient(135deg, rgba(139, 92, 167, 0.15) 0%, rgba(75, 0, 130, 0.1) 100%)",
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.4625523603604!2d73.86480827549687!3d18.462695782619527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2ea950f616219%3A0x321bdae2cea9f064!2sVishwakarma%20Institute%20of%20Technology%20(VIT)!5e0!3m2!1sen!2sin!4v1772455954445!5m2!1sen!2sin"
                    className="w-full h-full rounded-lg relative z-10"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>

              {/* Custom GPT iframe placeholder */}
              <div className="group flex-[2] min-h-[250px] sm:min-h-[350px]">
                <div className="relative p-2 rounded-xl backdrop-blur-md border border-white/10 hover:border-yellow-400/50 transition-all duration-500 overflow-hidden h-full flex flex-col"
                  style={{
                    background: "linear-gradient(135deg, rgba(139, 92, 167, 0.15) 0%, rgba(75, 0, 130, 0.1) 100%)",
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Title / Header block removed and absorbed into CTA */}

                  {/* CTA Content (replaces iframe due to X-Frame-Options block) */}
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-black/40 rounded-lg relative z-10 group/cta hover:bg-black/50 transition-colors">
                    <svg xmlns="http://www.w3.org/polymorphic-react" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400 mb-4 opacity-80"><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></svg>
                    <h3 className="text-xl font-semibold text-white mb-2">Chat with our Custom AI</h3>
                    <p className="text-white/70 text-sm mb-6 max-w-[280px]">
                      Start a conversation with our custom assistant to learn more about the conclave!
                    </p>

                    <a
                      href="https://chatgpt.com/g/g-69a586686cac819191b5804ae53698b2-vishwaconclave"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400 border border-yellow-400/50 font-medium py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-yellow-400/20"
                    >
                      Open in ChatGPT <svg xmlns="http://www.w3.org/polymorphic-react" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Form and Phone Card */}
            <div className="flex-1 flex flex-col gap-3 lg:gap-6 group">

              {/* Contact Form */}
              <div className="relative p-4 sm:p-6 rounded-xl backdrop-blur-md border border-white/10 overflow-hidden flex-1"
                style={{ background: "linear-gradient(135deg, rgba(139, 92, 167, 0.15) 0%, rgba(75, 0, 130, 0.1) 100%)", boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="relative z-10">
                  <h4 className="text-white text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2">
                    <Mail className="w-5 h-5 text-yellow-400" />
                    Get in Touch
                  </h4>
                  <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-3">
                    <input type="text" name="user_name" placeholder="Your Name" required className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-4 pr-3 text-white placeholder:text-white/50 focus:outline-none focus:border-yellow-400/50 transition-colors" />
                    <input type="email" name="user_email" placeholder="Your Email" required className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-4 pr-3 text-white placeholder:text-white/50 focus:outline-none focus:border-yellow-400/50 transition-colors" />
                    <textarea name="message" placeholder="Your Message" rows={4} required className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-4 pr-3 text-white placeholder:text-white/50 focus:outline-none focus:border-yellow-400/50 transition-colors resize-none"></textarea>

                    <button type="submit" disabled={isSubmitting} className="mt-2 w-full bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400 border border-yellow-400/50 font-medium py-2 px-4 rounded-lg transition-all duration-300 disabled:opacity-50 flex justify-center items-center gap-2">
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </button>

                    {status === "success" && <p className="text-green-400 text-sm text-center mt-2">Message sent successfully!</p>}
                    {status === "error" && <p className="text-red-400 text-sm text-center mt-2">Failed to send message. Check credentials.</p>}
                  </form>
                </div>
              </div>

              {/* Phone Card */}
              <div className="relative p-3 sm:p-4 rounded-xl backdrop-blur-md border border-white/10 hover:border-yellow-400/50 transition-all duration-500 overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgba(139, 92, 167, 0.15) 0%, rgba(75, 0, 130, 0.1) 100%)",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex flex-col items-center text-center gap-2 sm:gap-3">
                  <div className="flex gap-2 items-center mb-1">
                    <div className="p-2 rounded-lg bg-yellow-400/10 group-hover:bg-yellow-400/20 transition-colors duration-300">
                      <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
                    </div>
                    <h4 className="text-white text-base sm:text-lg font-semibold">Phone</h4>
                  </div>
                  <div className="w-full">
                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 text-white/80">
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-1 lg:gap-3 p-2 rounded-lg bg-white/5">
                        <span className="text-xs sm:text-sm font-medium text-yellow-400">Krishna Vyas</span>
                        <span className="text-sm font-medium">+91 73979 25606</span>
                      </div>
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-1 lg:gap-3 p-2 rounded-lg bg-white/5">
                        <span className="text-xs sm:text-sm font-medium text-yellow-400">Sharan Gujarathi</span>
                        <span className="text-sm font-medium">+91 75883 25838</span>
                      </div>
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-1 lg:gap-3 p-2 rounded-lg bg-white/5">
                        <span className="text-xs sm:text-sm font-medium text-yellow-400">Gauravi Kadam</span>
                        <span className="text-sm font-medium">+91 74983 87282</span>
                      </div>
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-1 lg:gap-3 p-2 rounded-lg bg-white/5">
                        <span className="text-xs sm:text-sm font-medium text-yellow-400">Neel Sahasrabudhe</span>
                        <span className="text-sm font-medium">+91 91759 52446</span>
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

      {/* Append Footer Natively Inside the Scroll Container */}
      <div className="w-full pointer-events-auto">
        <Footer />
      </div>
    </div>
  );
}