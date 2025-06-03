import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import image1 from '@assets/1.jpg';
import image2 from '@assets/2.jpg';

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&q=80",
      alt: "Professional construction site with modern equipment"
    },
    {
      image: image1,
      alt: "Construction project with colorful containers and steel framework"
    },
    {
      image: image2,
      alt: "Construction site showing container buildings with steel structures"
    }
  ];

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [slides.length]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Slideshow Background */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
              filter: "brightness(0.6)"
            }}
          />
        ))}
      </div>

      {/* Slideshow Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-[#F37022] scale-110' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      <div className="absolute inset-0 z-0 diagonal-box"></div>
      <div className="absolute inset-0 z-0 diagonal-stripe"></div>
      <div className="absolute inset-0 z-0 scaffold-pattern"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold font-montserrat mb-6 animate-fade-in">
            Build. Grow. Inspire.
          </h1>
          <p className="text-lg md:text-xl mb-10 animate-fade-in-delay-300">
            SKS Business Solutions delivers turnkey construction and maintenance services with a commitment to excellence and community impact.
          </p>
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 animate-fade-in-delay-600">
            <Button 
              onClick={() => scrollToSection('services')}
              className="px-6 py-3 bg-[#F37022] hover:bg-[#F37022]/90 text-white"
            >
              Explore Services
            </Button>
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline"
              className="px-6 py-3 bg-white text-[#1A1A1A] hover:bg-white/90"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
