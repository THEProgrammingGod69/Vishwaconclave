import { Instagram, Twitter, Youtube, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  onAboutClick?: () => void;
  onDomainsClick?: () => void;
  onHomeClick?: () => void;
  onWhyClick?: () => void;
  onContactClick?: () => void;
  onNarrativesClick: () => void;
  onMerchClick: () => void;

}

export function Navbar({
  onAboutClick,
  onDomainsClick,
  onHomeClick,
  onWhyClick,
  onContactClick,
  onNarrativesClick,
  onMerchClick,
}: NavbarProps) 
 {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false);
    if (onAboutClick) {
      onAboutClick();
    }
  };

  const handleDomainsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false);
    if (onDomainsClick) {
      onDomainsClick();
    }
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false);
    if (onHomeClick) {
      onHomeClick();
    }
  };
  const handleWhyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false);
    if (onWhyClick) {
      onWhyClick();
    }
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false);
    if (onContactClick) {
      onContactClick();
    }
  };

  const handleNarrativesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  setIsMenuOpen(false);
  onNarrativesClick();
};

const handleMerchClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  setIsMenuOpen(false);
  onMerchClick();
};



  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: "url('/images/background_nav.png')" }}
  />
  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
  {/* Dark overlay */}
  

  {/* Navbar content */}
  <div className="relative">
    {/* your existing navbar content stays exactly the same */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 pl-8 pr-4 md:pl-16 md:pr-8">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <img src='/images/vc-logo.png' className="rounded-b-lg" width={"40px"}/>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#home" 
              onClick={handleHomeClick}
              className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="#about" 
              onClick={handleAboutClick}
              className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
            >
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="#domains" 
              onClick={handleDomainsClick}
              className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
            >
              Domains
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="#why"
              onClick={handleWhyClick} 
              className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
            >
              Speakers
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
            </a>

            <a
  href="#narratives"
  onClick={handleNarrativesClick}
  className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
>
  Narratives
  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
</a>

<a
  href="#merch"
  onClick={handleMerchClick}
  className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
>
  Merch
  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
</a>

            <a 
              href="#contact"
              onClick={handleContactClick}
              className="relative text-white/90 hover:text-amber-400 transition-all duration-300 text-sm font-medium tracking-wide group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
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
              <span className={`absolute top-1 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`absolute top-3 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`absolute top-5 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-black/95 backdrop-blur-md border-t border-amber-400/20">
          <div className="px-4 py-6 space-y-1">
            <a 
              href="#home" 
              onClick={handleHomeClick}
              className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
            >
              Home
            </a>
            <a 
              href="#about" 
              onClick={handleAboutClick}
              className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
            >
              About
            </a>
            <a 
              href="#domains" 
              onClick={handleDomainsClick}
              className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
            >
              Domains
            </a>
            <a 
              href="#why"
              onClick={handleWhyClick} 
              className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
            >
              Speakers
            </a>

            <a
  href="#narratives"
  onClick={handleNarrativesClick}
  className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
>
  Narratives
</a>

<a
  href="#merch"
  onClick={handleMerchClick}
  className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
>
  Merch
</a>
            <a 
              href="#contact"
              onClick={handleContactClick}
              className="block px-4 py-3 text-white/90 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300 text-base font-medium"
            >
              Contact
            </a>
            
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
