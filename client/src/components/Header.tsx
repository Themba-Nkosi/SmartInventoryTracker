import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import sksIcon from '../assets/sksicon.png';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  // Sheet will handle its own close functionality with SheetClose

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
    // No need to manually close menu anymore, SheetClose handles it
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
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
          <Sheet>
            <SheetTrigger asChild>
              <Button 
                variant="outline"
                size="icon"
                aria-label="Toggle menu"
                className="border-[#F37022] text-[#F37022] hover:bg-[#F37022] hover:text-white"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#303030] scaffold-pattern border-l border-[#F37022]/20 p-6">
              <SheetHeader>
                <SheetTitle className="text-[#F37022]">SKS Business Solutions</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col space-y-3 font-montserrat text-sm mt-6">
                <SheetClose asChild>
                  <button onClick={() => scrollToSection('home')} className="py-2 text-[#F37022] hover:text-white transition-colors text-left">Home</button>
                </SheetClose>
                <SheetClose asChild>
                  <button onClick={() => scrollToSection('about')} className="py-2 text-[#F37022] hover:text-white transition-colors text-left">About Us</button>
                </SheetClose>
                <SheetClose asChild>
                  <button onClick={() => scrollToSection('services')} className="py-2 text-[#F37022] hover:text-white transition-colors text-left">Our Services</button>
                </SheetClose>
                <SheetClose asChild>
                  <button onClick={() => scrollToSection('projects')} className="py-2 text-[#F37022] hover:text-white transition-colors text-left">Projects</button>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/gallery" className="py-2 text-[#F37022] hover:text-white transition-colors text-left">Gallery</Link>
                </SheetClose>
                <SheetClose asChild>
                  <button onClick={() => scrollToSection('impact')} className="py-2 text-[#F37022] hover:text-white transition-colors text-left">Our Impact</button>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/csi" className="py-2 text-[#F37022] hover:text-white transition-colors text-left">CSI</Link>
                </SheetClose>
                <SheetClose asChild>
                  <button onClick={() => scrollToSection('clients')} className="py-2 text-[#F37022] hover:text-white transition-colors text-left">Clients</button>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/vacancies" className="py-2 text-[#F37022] hover:text-white transition-colors text-left">Careers</Link>
                </SheetClose>
                <SheetClose asChild>
                  <Button onClick={() => scrollToSection('contact')} className="py-2 bg-[#F37022] hover:bg-[#F37022]/90 text-white w-full mt-4">
                    Contact Us
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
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
