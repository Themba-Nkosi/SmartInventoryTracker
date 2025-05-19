import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import sksIcon from '../assets/sksicon.png';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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
    // Close the drawer when navigating
    setIsOpen(false);
    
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
          <Drawer open={isOpen} onOpenChange={setIsOpen}>
            <DrawerTrigger asChild>
              <Button 
                variant="outline"
                size="icon"
                aria-label="Toggle menu"
                className="border-[#F37022] text-[#F37022] hover:bg-[#F37022] hover:text-white"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="bg-[#303030] scaffold-pattern border-t border-[#F37022]/20">
              <DrawerHeader className="text-center">
                <DrawerTitle className="text-[#F37022] text-xl">SKS Business Solutions</DrawerTitle>
                <DrawerDescription className="text-white/70">Navigate our website</DrawerDescription>
              </DrawerHeader>
              <div className="px-4 py-2">
                <nav className="flex flex-col space-y-4 font-montserrat text-md">
                  <button onClick={() => scrollToSection('home')} className="py-3 text-[#F37022] hover:text-white transition-colors text-left border-b border-gray-700">Home</button>
                  <button onClick={() => scrollToSection('about')} className="py-3 text-[#F37022] hover:text-white transition-colors text-left border-b border-gray-700">About Us</button>
                  <button onClick={() => scrollToSection('services')} className="py-3 text-[#F37022] hover:text-white transition-colors text-left border-b border-gray-700">Our Services</button>
                  <button onClick={() => scrollToSection('projects')} className="py-3 text-[#F37022] hover:text-white transition-colors text-left border-b border-gray-700">Projects</button>
                  <Link href="/gallery" onClick={() => setIsOpen(false)} className="py-3 text-[#F37022] hover:text-white transition-colors text-left border-b border-gray-700">Gallery</Link>
                  <button onClick={() => scrollToSection('impact')} className="py-3 text-[#F37022] hover:text-white transition-colors text-left border-b border-gray-700">Our Impact</button>
                  <Link href="/csi" onClick={() => setIsOpen(false)} className="py-3 text-[#F37022] hover:text-white transition-colors text-left border-b border-gray-700">CSI</Link>
                  <button onClick={() => scrollToSection('clients')} className="py-3 text-[#F37022] hover:text-white transition-colors text-left border-b border-gray-700">Clients</button>
                  <Link href="/vacancies" onClick={() => setIsOpen(false)} className="py-3 text-[#F37022] hover:text-white transition-colors text-left border-b border-gray-700">Careers</Link>
                </nav>
              </div>
              <DrawerFooter>
                <Button 
                  onClick={() => {
                    scrollToSection('contact');
                    setIsOpen(false);
                  }} 
                  className="bg-[#F37022] hover:bg-[#F37022]/90 text-white"
                >
                  Contact Us
                </Button>
                <DrawerClose asChild>
                  <Button variant="outline" className="text-white border-[#F37022]">Close Menu</Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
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
