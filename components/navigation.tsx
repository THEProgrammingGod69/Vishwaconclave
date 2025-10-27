import { Instagram, Twitter, Youtube, Linkedin } from "lucide-react";

interface NavbarProps {
  onAboutClick?: () => void;
  onDomainsClick?: () => void;
  onHomeClick?: () => void;
  onWhyClick?: () => void;
  onContactClick?: () => void;
}

export function Navbar({ onAboutClick, onDomainsClick, onHomeClick, onWhyClick, onContactClick }: NavbarProps) {
  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onAboutClick) {
      onAboutClick();
    }
  };

  const handleDomainsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onDomainsClick) {
      onDomainsClick();
    }
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onHomeClick) {
      onHomeClick();
    }
  };
  const handleWhyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onWhyClick) {
      onWhyClick();
    }
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onContactClick) {
      onContactClick();
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-sm border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <a 
              href="#home" 
              onClick={handleHomeClick}
              className="text-white/90 hover:text-yellow-400 transition-colors duration-200 uppercase tracking-wider cursor-pointer"
            >
              Home
            </a>
            <a 
              href="#about" 
              onClick={handleAboutClick}
              className="text-white/90 hover:text-yellow-400 transition-colors duration-200 uppercase tracking-wider cursor-pointer"
            >
              About
            </a>
            <a 
              href="#domains" 
              onClick={handleDomainsClick}
              className="text-white/90 hover:text-yellow-400 transition-colors duration-200 uppercase tracking-wider cursor-pointer"
            >
              Domains
            </a>
            <a 
              href="#why"
              onClick={handleWhyClick} 
              className="text-white/90 hover:text-yellow-400 transition-colors duration-200 uppercase tracking-wider cursor-pointer"
            >
              Why VC?
            </a>
            <a 
              href="#contact"
              onClick={handleContactClick}
              className="text-white/90 hover:text-yellow-400 transition-colors duration-200 uppercase tracking-wider cursor-pointer"
            >
              Contact
            </a>
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center gap-4">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/80 hover:text-yellow-400 transition-colors duration-200"
            >
              <Instagram size={20} />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/80 hover:text-yellow-400 transition-colors duration-200"
            >
              <Twitter size={20} />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/80 hover:text-yellow-400 transition-colors duration-200"
            >
              <Youtube size={20} />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/80 hover:text-yellow-400 transition-colors duration-200"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
