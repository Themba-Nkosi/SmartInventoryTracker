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
import mvulaTrustLogo from "@assets/mvulatrust-logo.b2a2681b.png";
import cidbLogo from "@assets/CIDB_LogoCMYK-1-ozigeds7qcyubbyessmsx5sq70zcosh4zu79lb5w1c_1751449560630.png";
import psiraLogo from "@assets/PSIRA_1752155046186.png";
import nhbrcLogo from "@assets/nhbrc-160238_1751449560630.png";
import dolLogo from "@assets/dol_1751449560629.jpg";
import transnetLogo from "@assets/Transnet_logo.svg_1752156570052.png";

interface ClientLogoProps {
  logo: string;
  alt: string;
}

const ClientLogo: React.FC<ClientLogoProps> = ({ logo, alt }) => {
  return (
    <div className="flex-shrink-0">
      <div className="bg-white p-4 md:p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 w-40 h-24 md:w-52 md:h-32 flex items-center justify-center">
        <img 
          src={logo} 
          alt={alt}
          className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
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
    { logo: nwuLogo, alt: "North-West University" },
    { logo: mvulaTrustLogo, alt: "Imvula Trust" },
    { logo: cidbLogo, alt: "Construction Industry Development Board" },
    { logo: psiraLogo, alt: "Private Security Industry Regulatory Authority" },
    { logo: nhbrcLogo, alt: "National Home Builders Registration Council" },
    { logo: dolLogo, alt: "Department of Labour" },
    { logo: transnetLogo, alt: "Transnet SOC Ltd" }
  ];

  return (
    <section id="clients" className="py-16 md:py-24 bg-[#D9D9D9] bg-opacity-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4">Key <span className="text-[#f47f0e]">Clients</span></h2>
          <p className="max-w-3xl mx-auto text-lg">Trusted by leading organizations across South Africa.</p>
        </div>
        
        <div className="logos-carousel">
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
