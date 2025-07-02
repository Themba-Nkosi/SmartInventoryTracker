import React from 'react';
import { Heart, Handshake, Zap } from 'lucide-react';
import aboutImage from "@assets/Untitled-6.jpg";

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4">About <span className="text-[#F37022]">SKS</span></h2>
          <p className="max-w-3xl mx-auto text-lg">Our legacy of excellence, family-owned values, and commitment to quality have made us a trusted partner in the construction industry.</p>
          
          {/* 20th Anniversary Celebration */}
          <div className="mt-12 mx-auto max-w-2xl">
            <div className="relative bg-gradient-to-r from-[#F37022]/10 via-yellow-50 to-[#F37022]/10 p-8 rounded-2xl border border-[#F37022]/20">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-[#F37022] to-[#FF8C42] px-6 py-2 rounded-full shadow-lg">
                  <span className="text-white font-bold text-sm">🎊 20 YEARS OF EXCELLENCE 🎊</span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold text-[#303030] mb-3">Two Decades of Building Dreams</h3>
                <p className="text-gray-700">
                  Since 2004, we've been transforming communities through quality construction, 
                  reliable maintenance services, and unwavering commitment to our clients' success.
                </p>
                <div className="flex justify-center items-center gap-6 mt-6 text-sm font-semibold text-[#F37022]">
                  <div className="text-center">
                    <div className="text-2xl font-bold">30+</div>
                    <div>Projects Completed</div>
                  </div>
                  <div className="w-px h-12 bg-[#F37022]/30"></div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">20</div>
                    <div>Years of Service</div>
                  </div>
                  <div className="w-px h-12 bg-[#F37022]/30"></div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">50+</div>
                    <div>Happy Clients</div>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-[#F37022] rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <img 
              src={aboutImage} 
              alt="SKS Business Solutions - About Us" 
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold font-montserrat mb-4">Our Mission</h3>
            <p className="text-lg mb-6 italic">"To Work Safe, Flawlessly, Clean and Provide Quality Workmanship by Using SABS Approved Material and Skilled Personnel Always."</p>
            
            <h3 className="text-2xl font-bold font-montserrat mb-4">Our Vision</h3>
            <p className="text-lg mb-6">To be a Preferred Service Provider and a Power House in General and Maintenance, Civil, Electrical and Construction Both in the Private and Public Sector.</p>
            
            <h3 className="text-2xl font-bold font-montserrat mb-4">Our Legacy</h3>
            <p className="mb-6">
              Founded in June 2005 by the late Siphiwe Zwane in the township of Soweto, SKS Business Solutions has grown from humble beginnings to become a trusted name in construction and maintenance services. Now led by Zama Zwane, who worked closely with her father since inception, we continue to honor his legacy while maintaining our family-owned values and commitment to excellence.
            </p>
            
            <h3 className="text-2xl font-bold font-montserrat mb-4">Our Commitment to Empowerment</h3>
            <p className="mb-6">
              As a 100% black-owned, township-based company, SKS demonstrates that disability is not a barrier to success. We proudly employ women, youth, and persons with disabilities, having created over 500 jobs since our inception while contributing to township and rural economy revitalization.
            </p>
            
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-montserrat mb-4">Our Core Values</h3>
              
              <div className="flex items-start">
                <div className="mr-4 mt-1 bg-[#F37022] rounded-full p-2 text-white">
                  <Heart className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-montserrat mb-1">Care</h4>
                  <p>Make Things Better</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-4 mt-1 bg-[#F37022] rounded-full p-2 text-white">
                  <Handshake className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-montserrat mb-1">Honour</h4>
                  <p>Keep Your Word</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-4 mt-1 bg-[#F37022] rounded-full p-2 text-white">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-montserrat mb-1">Impact</h4>
                  <p>Perform in the Best Way</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
