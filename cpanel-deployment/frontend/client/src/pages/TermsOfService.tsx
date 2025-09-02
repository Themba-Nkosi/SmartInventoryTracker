import React from 'react';
import { Helmet } from 'react-helmet';

const TermsOfService: React.FC = () => {
  return (
    <main className="pt-24 pb-20">
      <Helmet>
        <title>Terms of Service | SKS Business Solutions</title>
        <meta name="description" content="Terms of Service for SKS Business Solutions - Legal terms and conditions for our services" />
      </Helmet>
      
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-[#303030] font-montserrat">
            Terms of Service
          </h1>
          <div className="h-1 w-24 bg-[#F37022] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600">
            Last updated: {new Date().toLocaleDateString('en-ZA')}
          </p>
        </div>
        
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600 mb-4">
              By accessing and using the services of SKS Business Solutions ("Company," "we," "our," or "us"), 
              you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">2. Description of Services</h2>
            <p className="text-gray-600 mb-4">
              SKS Business Solutions provides construction, maintenance, and related business services including:
            </p>
            <ul className="list-disc ml-6 text-gray-600 space-y-1">
              <li>Construction and building services</li>
              <li>Maintenance and repair work</li>
              <li>Project management and consulting</li>
              <li>Safety and compliance services</li>
              <li>Related professional services</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">3. Terms of Engagement</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-[#303030] mb-2">3.1 Project Agreements</h3>
                <p className="text-gray-600">
                  All projects require a written agreement specifying scope, timeline, costs, and deliverables. 
                  Verbal agreements are not binding.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#303030] mb-2">3.2 Payment Terms</h3>
                <p className="text-gray-600">
                  Payment terms will be specified in individual project agreements. Late payments may incur 
                  additional charges as per the Consumer Protection Act.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#303030] mb-2">3.3 Changes to Scope</h3>
                <p className="text-gray-600">
                  Any changes to project scope must be agreed upon in writing and may result in adjusted 
                  timelines and costs.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">4. Quality and Warranties</h2>
            <p className="text-gray-600 mb-4">
              We guarantee our work according to industry standards and will remedy any defects resulting 
              from our workmanship within the warranty period specified in your project agreement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">5. Limitation of Liability</h2>
            <p className="text-gray-600 mb-4">
              Our liability is limited to the value of the services provided. We are not liable for 
              consequential, indirect, or punitive damages except where prohibited by law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">6. Safety and Compliance</h2>
            <p className="text-gray-600 mb-4">
              All work is performed in accordance with South African safety regulations and building codes. 
              Clients are responsible for ensuring site access and safety requirements are met.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">7. Intellectual Property</h2>
            <p className="text-gray-600 mb-4">
              All designs, plans, and proprietary methods remain the intellectual property of SKS Business Solutions 
              unless otherwise agreed in writing.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">8. Dispute Resolution</h2>
            <p className="text-gray-600 mb-4">
              Any disputes will first be addressed through good faith negotiation. If unresolved, 
              disputes will be handled through arbitration in accordance with South African law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">9. Governing Law</h2>
            <p className="text-gray-600 mb-4">
              These terms are governed by the laws of the Republic of South Africa. Any legal proceedings 
              will be conducted in the appropriate South African courts.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">10. Contact Information</h2>
            <p className="text-gray-600 mb-4">
              For questions regarding these Terms of Service, please contact us:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600">
                <strong>SKS Business Solutions</strong><br />
                Email: info@sksbusinesssolutions.co.za<br />
                Phone: +27 (0) 11 123 4567
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">11. Modifications</h2>
            <p className="text-gray-600">
              We reserve the right to modify these terms at any time. Changes will be effective immediately 
              upon posting to our website. Continued use of our services constitutes acceptance of modified terms.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default TermsOfService;