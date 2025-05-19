import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import sksIcon from '../assets/sksicon.png';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Add scroll event listener to detect when the user scrolls
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    // Close the mobile menu when navigating
    setMobileMenuOpen(false);
    
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed w-full bg-[#303030] scaffold-pattern z-50 transition-shadow duration-300 ${isScrolled ? 'shadow-md' : ''}`}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/" className="focus:outline-none flex items-center">
            <img 
              src={sksIcon} 
              alt="SKS Business Solutions" 
              className="h-12 w-auto" 
            />
            <span className="ml-3 text-[#F37022] font-bold text-xl font-montserrat">SKS Business Solutions</span>
          </Link>
        </div>
        
        {/* Mobile menu button */}
        <div className="block lg:hidden">
          <Button 
            variant="outline"
            size="icon"
            aria-label="Toggle menu"
            className="border-[#F37022] text-[#F37022] hover:bg-[#F37022] hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
        
        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium font-montserrat">
          <button onClick={() => scrollToSection('home')} className="text-[#F37022] hover:text-white transition-colors">Home</button>
          <button onClick={() => scrollToSection('about')} className="text-[#F37022] hover:text-white transition-colors">About Us</button>
          <button onClick={() => scrollToSection('services')} className="text-[#F37022] hover:text-white transition-colors">Our Services</button>
          <button onClick={() => scrollToSection('projects')} className="text-[#F37022] hover:text-white transition-colors">Projects</button>
          <Link href="/gallery" className="text-[#F37022] hover:text-white transition-colors">Gallery</Link>
          <button onClick={() => scrollToSection('impact')} className="text-[#F37022] hover:text-white transition-colors">Our Impact</button>
          <Link href="/csi" className="text-[#F37022] hover:text-white transition-colors">CSI</Link>
          <button onClick={() => scrollToSection('clients')} className="text-[#F37022] hover:text-white transition-colors">Clients</button>
          <Link href="/vacancies" className="text-[#F37022] hover:text-white transition-colors">Careers</Link>
          <Button onClick={() => scrollToSection('contact')} className="bg-[#F37022] hover:bg-[#F37022]/90 text-white">
            Contact Us
          </Button>
        </nav>
      </div>

      {/* Simple Mobile Menu - Full Screen Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-[#303030] z-50 overflow-y-auto">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center mb-8">
              <Link href="/" className="focus:outline-none flex items-center" onClick={() => setMobileMenuOpen(false)}>
                <img 
                  src={sksIcon} 
                  alt="SKS Business Solutions" 
                  className="h-10 w-auto" 
                />
                <span className="ml-3 text-[#F37022] font-bold text-lg font-montserrat">SKS Business Solutions</span>
              </Link>
              <Button 
                variant="outline"
                size="icon"
                aria-label="Close menu"
                className="border-[#F37022] text-[#F37022] hover:bg-[#F37022] hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            
            <nav className="flex flex-col space-y-5 mt-6">
              <button 
                onClick={() => scrollToSection('home')} 
                className="py-4 text-xl text-[#F37022] hover:text-white transition-colors border-b border-gray-800"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                className="py-4 text-xl text-[#F37022] hover:text-white transition-colors border-b border-gray-800"
              >
                About Us
              </button>
              <button 
                onClick={() => scrollToSection('services')} 
                className="py-4 text-xl text-[#F37022] hover:text-white transition-colors border-b border-gray-800"
              >
                Our Services
              </button>
              <button 
                onClick={() => scrollToSection('projects')} 
                className="py-4 text-xl text-[#F37022] hover:text-white transition-colors border-b border-gray-800"
              >
                Projects
              </button>
              <Link 
                href="/gallery" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-4 text-xl text-[#F37022] hover:text-white transition-colors border-b border-gray-800"
              >
                Gallery
              </Link>
              <button 
                onClick={() => scrollToSection('impact')} 
                className="py-4 text-xl text-[#F37022] hover:text-white transition-colors border-b border-gray-800"
              >
                Our Impact
              </button>
              <Link 
                href="/csi" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-4 text-xl text-[#F37022] hover:text-white transition-colors border-b border-gray-800"
              >
                CSI
              </Link>
              <button 
                onClick={() => scrollToSection('clients')} 
                className="py-4 text-xl text-[#F37022] hover:text-white transition-colors border-b border-gray-800"
              >
                Clients
              </button>
              <Link 
                href="/vacancies" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-4 text-xl text-[#F37022] hover:text-white transition-colors border-b border-gray-800"
              >
                Careers
              </Link>
              <Button 
                onClick={() => scrollToSection('contact')} 
                className="mt-4 py-6 bg-[#F37022] hover:bg-[#F37022]/90 text-white text-xl"
              >
                Contact Us
              </Button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
