import React from 'react';
import { Helmet } from 'react-helmet';

const PrivacyPolicy: React.FC = () => {
  return (
    <main className="pt-24 pb-20">
      <Helmet>
        <title>Privacy Policy | SKS Business Solutions</title>
        <meta name="description" content="Privacy Policy for SKS Business Solutions - Learn how we protect your personal information" />
      </Helmet>
      
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-[#303030] font-montserrat">
            Privacy Policy
          </h1>
          <div className="h-1 w-24 bg-[#F37022] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600">
            Last updated: {new Date().toLocaleDateString('en-ZA')}
          </p>
        </div>
        
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">1. Information We Collect</h2>
            <p className="text-gray-600 mb-4">
              SKS Business Solutions ("we," "our," or "us") collects information you provide directly to us, 
              such as when you contact us through our website, request services, or communicate with us.
            </p>
            <div className="ml-6">
              <h3 className="text-xl font-semibold text-[#303030] mb-2">Personal Information may include:</h3>
              <ul className="list-disc ml-6 text-gray-600 space-y-1">
                <li>Name and contact information (email, phone number, address)</li>
                <li>Company information and job title</li>
                <li>Project details and service requirements</li>
                <li>Communication preferences</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">2. How We Use Your Information</h2>
            <p className="text-gray-600 mb-4">We use the information we collect to:</p>
            <ul className="list-disc ml-6 text-gray-600 space-y-1">
              <li>Provide, maintain, and improve our services</li>
              <li>Respond to your inquiries and fulfill your requests</li>
              <li>Send you updates about our services and projects</li>
              <li>Comply with legal and regulatory requirements</li>
              <li>Protect our rights and prevent fraud</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">3. Information Sharing</h2>
            <p className="text-gray-600 mb-4">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, 
              except as described in this policy. We may share your information with:
            </p>
            <ul className="list-disc ml-6 text-gray-600 space-y-1">
              <li>Service providers who assist us in operating our business</li>
              <li>Professional advisors such as lawyers and accountants</li>
              <li>Government authorities when required by law</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">4. Data Security</h2>
            <p className="text-gray-600 mb-4">
              We implement appropriate technical and organizational measures to protect your personal information 
              against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission 
              over the internet is 100% secure.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">5. Your Rights</h2>
            <p className="text-gray-600 mb-4">
              Under the Protection of Personal Information Act (POPIA), you have the right to:
            </p>
            <ul className="list-disc ml-6 text-gray-600 space-y-1">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Delete your personal information</li>
              <li>Object to processing of your information</li>
              <li>Withdraw consent where processing is based on consent</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#303030] mb-4">6. Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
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
            <h2 className="text-2xl font-bold text-[#303030] mb-4">7. Changes to This Policy</h2>
            <p className="text-gray-600">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
              the new Privacy Policy on this page and updating the "Last updated" date.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;