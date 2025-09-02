import React, { useEffect } from 'react';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import ProjectsSection from '@/components/ProjectsSection';
import ImpactSection from '@/components/ImpactSection';
import FounderSection from '@/components/FounderSection';
import ClientsSection from '@/components/ClientsSection';
import ContactSection from '@/components/ContactSection';
import GallerySection from '@/components/GallerySection';
import VacanciesSection from '@/components/VacanciesSection';
import CSISection from '@/components/CSISection';
import AccreditationsSection from '@/components/AccreditationsSection';
import DiagonalBanner from '@/components/DiagonalBanner';
import { Helmet } from 'react-helmet';

const Home: React.FC = () => {
  // Handle hash navigation for direct links like /#about
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.substring(1); // Remove the #
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100); // Small delay to ensure page is rendered
    }
  }, []);

  return (
    <>
      <Helmet>
        <title>SKS Business Solutions | Build. Grow. Inspire.</title>
        <meta name="description" content="SKS Business Solutions delivers turnkey construction and maintenance services with a commitment to excellence and community impact." />
      </Helmet>
      <main>
        <HeroSection />
        <DiagonalBanner
          title="Building Excellence"
          subtitle="Innovative solutions for construction and maintenance"
          bottomContent={
            <div className="flex items-center justify-center">
              <div className="h-1 w-20 bg-white opacity-40 rounded-full"></div>
            </div>
          }
        >
          <p className="text-lg md:text-xl opacity-80">
            Our commitment to quality and integrity drives everything we do.
          </p>
        </DiagonalBanner>
        <AboutSection />
        <ServicesSection />
        <AccreditationsSection />
        <DiagonalBanner
          title="Our Projects"
          subtitle="Transforming visions into reality through quality craftsmanship"
          bottomContent={
            <div className="flex items-center justify-center">
              <div className="h-1 w-20 bg-white opacity-40 rounded-full"></div>
            </div>
          }
        >
          <p className="text-lg md:text-xl opacity-80">
            Browse our portfolio of completed projects across residential, commercial, and industrial sectors.
          </p>
        </DiagonalBanner>
        <ProjectsSection />
        <GallerySection />
        <ImpactSection />
        <CSISection />
        <FounderSection />
        <ClientsSection />
        <VacanciesSection />
        <ContactSection />
      </main>
    </>
  );
};

export default Home;
