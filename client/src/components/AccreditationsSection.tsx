import React from 'react';
import { Check, Award, Shield, FileCheck } from 'lucide-react';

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
            <div className="flex items-center justify-center w-12 h-12 bg-[#F37022]/10 rounded-full mb-4 mx-auto">
              <Award className="h-6 w-6 text-[#F37022]" />
            </div>
            <h3 className="text-xl font-bold text-center mb-4">NHBRC</h3>
            <p className="text-center text-gray-600 mb-3">National Home Builders Registration Council</p>
            <p className="text-center font-semibold">Registration Number:</p>
            <p className="text-center text-[#F37022] font-bold">1-37183320</p>
          </div>
          
          {/* CIDB Registration */}
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#F37022] hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center w-12 h-12 bg-[#F37022]/10 rounded-full mb-4 mx-auto">
              <Shield className="h-6 w-6 text-[#F37022]" />
            </div>
            <h3 className="text-xl font-bold text-center mb-4">CIDB</h3>
            <p className="text-center text-gray-600 mb-3">Construction Industry Development Board</p>
            <p className="text-center font-semibold">Registration Number:</p>
            <p className="text-center text-[#F37022] font-bold">172903</p>
          </div>
          
          {/* Electrical Contractor Registration */}
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#F37022] hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center w-12 h-12 bg-[#F37022]/10 rounded-full mb-4 mx-auto">
              <FileCheck className="h-6 w-6 text-[#F37022]" />
            </div>
            <h3 className="text-xl font-bold text-center mb-4">DOL</h3>
            <p className="text-center text-gray-600 mb-3">Electrical Contractor Registration</p>
            <p className="text-center font-semibold">Registration Number:</p>
            <p className="text-center text-[#F37022] font-bold">GS02192</p>
          </div>
          
          {/* PSIRA Registration */}
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#F37022] hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center w-12 h-12 bg-[#F37022]/10 rounded-full mb-4 mx-auto">
              <Check className="h-6 w-6 text-[#F37022]" />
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