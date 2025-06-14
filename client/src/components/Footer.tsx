import React from 'react';
import { Link, useLocation } from 'wouter';
import { Facebook, Linkedin, Twitter, Instagram } from 'lucide-react';
import verticalLogo from '../assets/VERTICAL ORANGE.png';
import welitLogo from '@assets/ChatGPT Image Jun 14, 2025, 05_52_35 PM_1749916469733.png';

const Footer: React.FC = () => {
  const [location, setLocation] = useLocation();

  const navigateToSection = (id: string) => {
    // If we're not on home page, navigate to home first
    if (location !== '/') {
      setLocation(`/#${id}`);
      return;
    }
    
    // If we're on home page, scroll to section
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#303030] scaffold-pattern text-white py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <img 
                src={verticalLogo} 
                alt="SKS Business Solutions" 
                className="h-32 w-auto" 
              />
            </div>
            <p className="mb-4">Build. Grow. Inspire.</p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold font-montserrat mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => navigateToSection('home')}
                  className="hover:text-[#F37022] transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateToSection('about')}
                  className="hover:text-[#F37022] transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateToSection('services')}
                  className="hover:text-[#F37022] transition-colors text-left"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateToSection('projects')}
                  className="hover:text-[#F37022] transition-colors text-left"
                >
                  Projects
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateToSection('impact')}
                  className="hover:text-[#F37022] transition-colors text-left"
                >
                  Our Impact
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold font-montserrat mb-4">Our Office</h3>
            <ul className="space-y-2 text-sm">
              <li>1163 Frans Venter Street, Eternia Avenue, Roodepoort 1709</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold font-montserrat mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>011 674 0922</li>
              <li>info@sksbusiness.co.za</li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-white hover:text-[#F37022] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-[#F37022] transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-[#F37022] transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-[#F37022] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white border-opacity-20 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-4">
            <p className="text-sm opacity-70">© {new Date().getFullYear()} SKS Business Solutions. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-sm opacity-70">
              <Link href="/privacy-policy" className="hover:text-[#F37022] transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="hover:text-[#F37022] transition-colors">Terms of Service</Link>
            </div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <img 
                src={welitLogo} 
                alt="WELIT Logo" 
                className="h-8 w-8"
              />
              <p className="text-sm opacity-70">
                Website created by{' '}
                <a 
                  href="https://www.welit.co.za" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#F37022] hover:text-white transition-colors font-medium"
                >
                  WELIT - We Live in Technology
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
