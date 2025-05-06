import React from 'react';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import ProjectsSection from '@/components/ProjectsSection';
import ImpactSection from '@/components/ImpactSection';
import FounderSection from '@/components/FounderSection';
import ClientsSection from '@/components/ClientsSection';
import ContactSection from '@/components/ContactSection';
import LogoMeaningSection from '@/components/LogoMeaningSection';
import { Helmet } from 'react-helmet';

const Home: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>SKS Business Solutions | Build. Grow. Inspire.</title>
        <meta name="description" content="SKS Business Solutions delivers turnkey construction and maintenance services with a commitment to excellence and community impact." />
      </Helmet>
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <LogoMeaningSection />
        <ImpactSection />
        <FounderSection />
        <ClientsSection />
        <ContactSection />
      </main>
    </>
  );
};

export default Home;
