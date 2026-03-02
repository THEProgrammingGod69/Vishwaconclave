import { Instagram, Twitter, Youtube, Linkedin } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/background_nav.png')" }}
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Navbar content */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 pl-8 pr-4 md:pl-16 md:pr-8">
            {/* Logo/Brand */}
            <div className="flex-shrink-0">
              <Link href="/">
                <img src="/images/vc-logo.png" alt="Logo" className="rounded-b-lg" width={40} />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/about"
                className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
              >
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/team"
                className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
              >
                Speakers
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>

              <Link
                href="/narratives"
                className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
              >
                Narratives
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>

              <Link
                href="/merch"
                className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
              >
                Merch
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>

              <Link
                href="/contact"
                className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
              >
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </div>

            {/* Desktop Social Media Icons */}
            <div className="hidden md:flex items-center space-x-3">
              <a
                href="https://www.instagram.com/vishwaconclave/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-white/70 hover:text-amber-400 hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://x.com/vishwaconclave"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-white/70 hover:text-amber-400 hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://www.youtube.com/@vishwaconclave1448"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-white/70 hover:text-amber-400 hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Youtube size={18} />
              </a>
              <a
                href="https://www.linkedin.com/company/vishwaconclave/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-white/70 hover:text-amber-400 hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={18} />
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white/90 hover:text-amber-400 hover:bg-white/10 rounded-lg transition-all duration-300"
            >
              <div className="relative w-6 h-6">
                <span
                  className={`absolute top-1 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-2" : ""
                    }`}
                ></span>
                <span
                  className={`absolute top-3 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""
                    }`}
                ></span>
                <span
                  className={`absolute top-5 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                    }`}
                ></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <div className="bg-black/95 backdrop-blur-md border-t border-amber-400/20">
            <div className="px-4 py-6 space-y-1">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
              >
                About
              </Link>
              <Link
                href="/team"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
              >
                Speakers
              </Link>

              <Link
                href="/narratives"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
              >
                Narratives
              </Link>

              <Link
                href="/merch"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
              >
                Merch
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
              >
                Contact
              </Link>

              {/* Mobile Social Media Icons */}
              <div className="flex items-center justify-center space-x-4 pt-6 mt-6 border-t border-amber-400/20">
                <a
                  href="https://www.instagram.com/vishwaconclave/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 text-white/70 hover:text-amber-400 hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://x.com/vishwaconclave"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 text-white/70 hover:text-amber-400 hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href="https://www.youtube.com/@vishwaconclave1448"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 text-white/70 hover:text-amber-400 hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Youtube size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/company/vishwaconclave/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 text-white/70 hover:text-amber-400 hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
