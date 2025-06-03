import React, { useEffect, useRef } from 'react';

// Import client logos
import prasaLogo from "@assets/Prasa_logo.svg.png";
import randWaterLogo from "@assets/Rand_Water_logo.svg.png";
import telkomLogo from "@assets/telkom-logo.webp";
import eskomLogo from "@assets/eskom-logo_orig.png";
import afrisamLogo from "@assets/Afrisam_Horizontal-Logo-and-POL-2020-1024x478.jpg";
import airportsLogo from "@assets/logo.png";
import joburgLogo from "@assets/1.png";
import ekurhuleniLogo from "@assets/0000908707_resized_ekurhuleni1022x575.jpg";
import gautengLogo from "@assets/thumb_3_infrastructure_development.png";
import healthLogo from "@assets/download.jpg";
import growthpointLogo from "@assets/growthpoint_logo-300x300.jpg";
import goldFieldsLogo from "@assets/Gold_Fields_logo.svg.png";
import nwuLogo from "@assets/SAGEA_affiliate-logos28-1536x828.png";

interface ClientLogoProps {
  name: string;
  logo: string;
  alt: string;
}

const ClientLogo: React.FC<ClientLogoProps> = ({ name, logo, alt }) => {
  return (
    <div className="flex-shrink-0 text-center">
      <div className="bg-white p-6 rounded-lg shadow-md min-w-[200px] h-32 flex items-center justify-center">
        <img 
          src={logo} 
          alt={alt}
          className="max-w-full max-h-full object-contain"
        />
      </div>
    </div>
  );
};

const ClientsSection: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!sliderRef.current) return;
    
    // Clone the items for infinite scroll effect
    const sliderTrack = sliderRef.current;
    const items = Array.from(sliderTrack.children);
    
    items.forEach(item => {
      const clone = item.cloneNode(true);
      sliderTrack.appendChild(clone);
    });
  }, []);
  
  const clients = [
    { name: "PRASA", logo: prasaLogo, alt: "Passenger Rail Agency of South Africa" },
    { name: "Rand Water", logo: randWaterLogo, alt: "Rand Water" },
    { name: "Telkom", logo: telkomLogo, alt: "Telkom South Africa" },
    { name: "Eskom", logo: eskomLogo, alt: "Eskom Holdings SOC Ltd" },
    { name: "AfriSam", logo: afrisamLogo, alt: "AfriSam" },
    { name: "Airports Company SA", logo: airportsLogo, alt: "Airports Company South Africa" },
    { name: "City of Johannesburg", logo: joburgLogo, alt: "City of Johannesburg" },
    { name: "City of Ekurhuleni", logo: ekurhuleniLogo, alt: "City of Ekurhuleni" },
    { name: "Gauteng Province", logo: gautengLogo, alt: "Gauteng Provincial Government" },
    { name: "Department of Health", logo: healthLogo, alt: "Department of Health SA" },
    { name: "Growthpoint Properties", logo: growthpointLogo, alt: "Growthpoint Properties" },
    { name: "Gold Fields", logo: goldFieldsLogo, alt: "Gold Fields Limited" },
    { name: "North-West University", logo: nwuLogo, alt: "North-West University" }
  ];

  return (
    <section id="clients" className="py-16 md:py-24 bg-[#D9D9D9] bg-opacity-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4">Key <span className="text-[#F37022]">Clients</span></h2>
          <p className="max-w-3xl mx-auto text-lg">Trusted by leading organizations across South Africa.</p>
        </div>
        
        <div className="client-slider relative overflow-hidden py-10">
          <div ref={sliderRef} className="flex space-x-16 items-center client-slider-track">
            {clients.map((client, index) => (
              <ClientLogo key={index} name={client.name} logo={client.logo} alt={client.alt} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
