import React, { useEffect, useRef } from 'react';

// Import client logos
import prasaLogo from "@assets/Prasa_logo.svg.png";
import randWaterLogo from "@assets/Rand_Water_logo.svg.png";
import telkomLogo from "@assets/telkom-logo.webp";
import eskomLogo from "@assets/eskom-logo_orig.png";
import afrisamLogo from "@assets/Afrisam_Horizontal-Logo-and-POL-2020-1024x478.jpg";
import airportsLogo from "@assets/logo.png";
import joburgLogo from "@assets/City_of_Johannesburg_logo.svg_1752067518265.png";
import ekurhuleniLogo from "@assets/0000908707_resized_ekurhuleni1022x575.jpg";
import gautengLogo from "@assets/thumb_3_infrastructure_development.png";
import healthLogo from "@assets/download.jpg";
import growthpointLogo from "@assets/growthpoint_logo-300x300.jpg";
import goldFieldsLogo from "@assets/Gold_Fields_logo.svg.png";
import nwuLogo from "@assets/SAGEA_affiliate-logos28-1536x828.png";

interface ClientLogoProps {
  logo: string;
  alt: string;
}

const ClientLogo: React.FC<ClientLogoProps> = ({ logo, alt }) => {
  return (
    <div className="flex-shrink-0">
      <div className="bg-white p-4 rounded-lg shadow-md w-48 h-28 flex items-center justify-center mx-4">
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
  const clients = [
    { logo: prasaLogo, alt: "Passenger Rail Agency of South Africa" },
    { logo: randWaterLogo, alt: "Rand Water" },
    { logo: telkomLogo, alt: "Telkom South Africa" },
    { logo: eskomLogo, alt: "Eskom Holdings SOC Ltd" },
    { logo: afrisamLogo, alt: "AfriSam" },
    { logo: airportsLogo, alt: "Airports Company South Africa" },
    { logo: joburgLogo, alt: "City of Johannesburg" },
    { logo: ekurhuleniLogo, alt: "City of Ekurhuleni" },
    { logo: gautengLogo, alt: "Gauteng Provincial Government" },
    { logo: healthLogo, alt: "Department of Health SA" },
    { logo: growthpointLogo, alt: "Growthpoint Properties" },
    { logo: goldFieldsLogo, alt: "Gold Fields Limited" },
    { logo: nwuLogo, alt: "North-West University" }
  ];

  return (
    <section id="clients" className="py-16 md:py-24 bg-[#D9D9D9] bg-opacity-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4">Key <span className="text-[#F37022]">Clients</span></h2>
          <p className="max-w-3xl mx-auto text-lg">Trusted by leading organizations across South Africa.</p>
        </div>
        
        <div className="relative overflow-hidden">
          <div className="logos-scroll-container">
            <div className="logos-scroll">
              {clients.map((client, index) => (
                <ClientLogo key={index} logo={client.logo} alt={client.alt} />
              ))}
            </div>
            <div className="logos-scroll">
              {clients.map((client, index) => (
                <ClientLogo key={`duplicate-${index}`} logo={client.logo} alt={client.alt} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
