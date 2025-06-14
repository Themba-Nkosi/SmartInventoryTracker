import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import sksIcon from '../assets/sksicon.png';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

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

  const navigateToSection = (id: string) => {
    // Close the mobile menu when navigating
    setIsMenuOpen(false);
    
    // If we're not on home page, navigate to home first
    if (location !== '/') {
      setLocation(`/#${id}`);
      return;
    }
    
    // If we're on home page, scroll to section
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed w-full bg-[#303030] z-50 transition-shadow duration-300 ${isScrolled ? 'shadow-md' : ''}`}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="focus:outline-none flex items-center">
            <img 
              src={sksIcon} 
              alt="SKS Business Solutions" 
              className="h-12 w-auto" 
            />
            <span className="ml-3 text-[#F37022] font-bold text-xl">SKS Business Solutions</span>
          </Link>
        </div>
        
        {/* Mobile menu button - simple button with no fancy styling */}
        <button 
          className="block lg:hidden text-[#F37022] border border-[#F37022] px-3 py-1 rounded"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>
        
        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium">
          <button onClick={() => navigateToSection('home')} className="text-[#F37022] hover:text-white">Home</button>
          <button onClick={() => navigateToSection('about')} className="text-[#F37022] hover:text-white">About Us</button>
          <button onClick={() => navigateToSection('services')} className="text-[#F37022] hover:text-white">Our Services</button>
          <button onClick={() => navigateToSection('projects')} className="text-[#F37022] hover:text-white">Projects</button>
          <Link href="/gallery" className="text-[#F37022] hover:text-white">Gallery</Link>
          <button onClick={() => navigateToSection('impact')} className="text-[#F37022] hover:text-white">Our Impact</button>
          <Link href="/csi" className="text-[#F37022] hover:text-white">CSI</Link>
          <button onClick={() => navigateToSection('clients')} className="text-[#F37022] hover:text-white">Clients</button>
          <Link href="/vacancies" className="text-[#F37022] hover:text-white">Careers</Link>
          <button onClick={() => navigateToSection('contact')} className="bg-[#F37022] hover:bg-[#F37022]/90 text-white px-4 py-2 rounded">
            Contact Us
          </button>
        </nav>
      </div>

      {/* Mobile Menu - basic dropdown with no fancy animations or components */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#303030] border-t border-gray-700">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-2">
              <button onClick={() => navigateToSection('home')} className="text-left py-2 text-[#F37022] hover:text-white border-b border-gray-700">Home</button>
              <button onClick={() => navigateToSection('about')} className="text-left py-2 text-[#F37022] hover:text-white border-b border-gray-700">About Us</button>
              <button onClick={() => navigateToSection('services')} className="text-left py-2 text-[#F37022] hover:text-white border-b border-gray-700">Our Services</button>
              <button onClick={() => navigateToSection('projects')} className="text-left py-2 text-[#F37022] hover:text-white border-b border-gray-700">Projects</button>
              <Link href="/gallery" onClick={() => setIsMenuOpen(false)} className="block text-left py-2 text-[#F37022] hover:text-white border-b border-gray-700">Gallery</Link>
              <button onClick={() => navigateToSection('impact')} className="text-left py-2 text-[#F37022] hover:text-white border-b border-gray-700">Our Impact</button>
              <Link href="/csi" onClick={() => setIsMenuOpen(false)} className="block text-left py-2 text-[#F37022] hover:text-white border-b border-gray-700">CSI</Link>
              <button onClick={() => navigateToSection('clients')} className="text-left py-2 text-[#F37022] hover:text-white border-b border-gray-700">Clients</button>
              <Link href="/vacancies" onClick={() => setIsMenuOpen(false)} className="block text-left py-2 text-[#F37022] hover:text-white border-b border-gray-700">Careers</Link>
              <button onClick={() => navigateToSection('contact')} className="text-left py-2 mt-4 bg-[#F37022] hover:bg-[#F37022]/90 text-white px-4 rounded">
                Contact Us
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
