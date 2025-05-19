import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { slide as BurgerMenu } from 'react-burger-menu';
import sksIcon from '../assets/sksicon.png';

// Styles for burger menu
const burgerStyles = {
  bmBurgerButton: {
    display: 'none', // We'll use our own button
  },
  bmBurgerBars: {
    background: '#F37022'
  },
  bmBurgerBarsHover: {
    background: '#a90000'
  },
  bmCrossButton: {
    height: '24px',
    width: '24px',
    top: '20px',
    right: '20px'
  },
  bmCross: {
    background: '#F37022'
  },
  bmMenuWrap: {
    position: 'fixed',
    height: '100%',
    top: '0',
    width: '270px',
  },
  bmMenu: {
    background: '#303030',
    padding: '2.5em 1.5em 0',
    fontSize: '1.15em',
    borderLeft: '1px solid rgba(243, 112, 34, 0.2)'
  },
  bmMorphShape: {
    fill: '#303030'
  },
  bmItemList: {
    color: '#F37022',
    padding: '0.8em',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  bmItem: {
    display: 'block'
  },
  bmOverlay: {
    background: 'rgba(0, 0, 0, 0.7)'
  }
};

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
    // Close the burger menu when navigating
    setMenuOpen(false);
    
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleMenuStateChange = (state: {isOpen: boolean}) => {
    setMenuOpen(state.isOpen);
  };

  return (
    <header className={`fixed w-full bg-[#303030] scaffold-pattern z-40 transition-shadow duration-300 ${isScrolled ? 'shadow-md' : ''}`}>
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
            className="border-[#F37022] text-[#F37022] hover:bg-[#F37022] hover:text-white z-50"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
        
        {/* Mobile Navigation with burger menu */}
        <div className="lg:hidden">
          <BurgerMenu 
            styles={burgerStyles} 
            right 
            isOpen={menuOpen}
            onStateChange={handleMenuStateChange}
            customBurgerIcon={false}
            width={'270px'}
          >
            <div className="pt-8 pb-4">
              <h2 className="text-[#F37022] text-xl font-bold mb-2 pl-4">Menu</h2>
              <div className="bg-gray-700/20 h-px w-full mb-4"></div>
            </div>
            
            <button onClick={() => scrollToSection('home')} className="w-full text-left py-3 text-[#F37022] hover:text-white transition-colors border-b border-gray-700/30">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="w-full text-left py-3 text-[#F37022] hover:text-white transition-colors border-b border-gray-700/30">
              About Us
            </button>
            <button onClick={() => scrollToSection('services')} className="w-full text-left py-3 text-[#F37022] hover:text-white transition-colors border-b border-gray-700/30">
              Our Services
            </button>
            <button onClick={() => scrollToSection('projects')} className="w-full text-left py-3 text-[#F37022] hover:text-white transition-colors border-b border-gray-700/30">
              Projects
            </button>
            <Link href="/gallery" onClick={() => setMenuOpen(false)} className="block w-full text-left py-3 text-[#F37022] hover:text-white transition-colors border-b border-gray-700/30">
              Gallery
            </Link>
            <button onClick={() => scrollToSection('impact')} className="w-full text-left py-3 text-[#F37022] hover:text-white transition-colors border-b border-gray-700/30">
              Our Impact
            </button>
            <Link href="/csi" onClick={() => setMenuOpen(false)} className="block w-full text-left py-3 text-[#F37022] hover:text-white transition-colors border-b border-gray-700/30">
              CSI
            </Link>
            <button onClick={() => scrollToSection('clients')} className="w-full text-left py-3 text-[#F37022] hover:text-white transition-colors border-b border-gray-700/30">
              Clients
            </button>
            <Link href="/vacancies" onClick={() => setMenuOpen(false)} className="block w-full text-left py-3 text-[#F37022] hover:text-white transition-colors border-b border-gray-700/30">
              Careers
            </Link>
            <div className="mt-8">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-[#F37022] hover:bg-[#F37022]/90 text-white"
              >
                Contact Us
              </Button>
            </div>
          </BurgerMenu>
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
    </header>
  );
};

export default Header;
