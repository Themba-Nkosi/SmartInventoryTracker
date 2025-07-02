import React from 'react';
import dolLogo from '@assets/dol_1751449560629.jpg';
import cidbLogo from '@assets/CIDB_LogoCMYK-1-ozigeds7qcyubbyessmsx5sq70zcosh4zu79lb5w1c_1751449560630.png';
import nhbrcLogo from '@assets/nhbrc-160238_1751449560630.png';
import psiraLogo from '@assets/PSIRAVerticallogo_1751449560631.png';

const AccreditationsSection: React.FC = () => {
  return (
    <section id="accreditations" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4">Accreditations & <span className="text-[#F37022]">Registrations</span></h2>
          <p className="max-w-3xl mx-auto text-lg">Our business is fully compliant with industry standards and regulations.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* NHBRC Registration */}
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#F37022] hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center h-16 mb-4 mx-auto">
              <img 
                src={nhbrcLogo} 
                alt="NHBRC Logo" 
                className="h-full w-auto object-contain"
              />
            </div>
            <h3 className="text-xl font-bold text-center mb-4">NHBRC</h3>
            <p className="text-center text-gray-600 mb-3">National Home Builders Registration Council</p>
            <p className="text-center font-semibold">Registration Number:</p>
            <p className="text-center text-[#F37022] font-bold">1-37183320</p>
          </div>
          
          {/* CIDB Registration */}
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#F37022] hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center h-16 mb-4 mx-auto">
              <img 
                src={cidbLogo} 
                alt="CIDB Logo" 
                className="h-full w-auto object-contain"
              />
            </div>
            <h3 className="text-xl font-bold text-center mb-4">CIDB</h3>
            <p className="text-center text-gray-600 mb-3">Construction Industry Development Board</p>
            <p className="text-center font-semibold">Registration Number:</p>
            <p className="text-center text-[#F37022] font-bold mb-3">172903</p>
            <p className="text-center font-semibold">Gradings:</p>
            <div className="text-center text-sm text-gray-700">
              <div className="grid grid-cols-2 gap-1">
                <span className="text-[#F37022] font-medium">PE 7CE</span>
                <span className="text-[#F37022] font-medium">6EB</span>
                <span className="text-[#F37022] font-medium">8GB</span>
                <span className="text-[#F37022] font-medium">7SE</span>
                <span className="text-[#F37022] font-medium">5SF</span>
                <span className="text-[#F37022] font-medium">7SI</span>
                <span className="text-[#F37022] font-medium">5SN</span>
                <span className="text-[#F37022] font-medium">5SO</span>
                <span className="text-[#F37022] font-medium">5SQ</span>
                <span className="text-[#F37022] font-medium">7EP</span>
                <span className="text-[#F37022] font-medium">7ME</span>
              </div>
            </div>
          </div>
          
          {/* DOL Registration */}
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#F37022] hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center h-16 mb-4 mx-auto">
              <img 
                src={dolLogo} 
                alt="Department of Labour Logo" 
                className="h-full w-auto object-contain"
              />
            </div>
            <h3 className="text-xl font-bold text-center mb-4">DOL</h3>
            <p className="text-center text-gray-600 mb-3">Electrical Contractor Registration</p>
            <p className="text-center font-semibold">Registration Number:</p>
            <p className="text-center text-[#F37022] font-bold">GS02192</p>
          </div>
          
          {/* PSIRA Registration */}
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#F37022] hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center h-16 mb-4 mx-auto">
              <img 
                src={psiraLogo} 
                alt="PSIRA Logo" 
                className="h-full w-auto object-contain"
              />
            </div>
            <h3 className="text-xl font-bold text-center mb-4">PSIRA</h3>
            <p className="text-center text-gray-600 mb-3">Private Security Industry Regulatory Authority</p>
            <p className="text-center font-semibold">Registration Number:</p>
            <p className="text-center text-[#F37022] font-bold">2605615</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccreditationsSection;