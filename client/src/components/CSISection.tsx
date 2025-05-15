import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { FaHandsHelping } from 'react-icons/fa';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

// Sample CSI initiatives (replace with actual initiatives)
const csiInitiatives = [
  {
    id: 1,
    title: 'Education Support Program',
    description: 'Providing resources and infrastructure to underprivileged schools in local communities.',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 2,
    title: 'Skills Development Initiative',
    description: 'Training programs for unemployed youth in construction and maintenance skills.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 3,
    title: 'Community Building Project',
    description: 'Renovating and building essential facilities in underserved communities.',
    image: 'https://images.unsplash.com/photo-1593113598332-cd59a93f9dd6?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  }
];

const CSISection: React.FC = () => {
  return (
    <section id="csi" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#303030] font-montserrat">
            Corporate Social Investment
          </h2>
          <div className="h-1 w-24 bg-[#F37022] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            At SKS Business Solutions, we believe in giving back to the communities where we operate. 
            Our CSI initiatives focus on sustainable development and empowering local communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {csiInitiatives.map((initiative) => (
            <Card key={initiative.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src={initiative.image} 
                  alt={initiative.title}
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-[#303030]">{initiative.title}</CardTitle>
                <CardDescription>{initiative.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="outline" className="border-[#F37022] text-[#F37022] hover:bg-[#F37022] hover:text-white w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="max-w-3xl mx-auto bg-gray-50 p-8 rounded-lg">
          <h3 className="text-2xl font-bold text-[#303030] mb-4 font-montserrat">Our Impact</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#F37022]">10+</div>
              <div className="text-gray-600 mt-2">Community Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#F37022]">500+</div>
              <div className="text-gray-600 mt-2">People Impacted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#F37022]">5M+</div>
              <div className="text-gray-600 mt-2">Investment (ZAR)</div>
            </div>
          </div>
          <p className="text-gray-600 text-center">
            We're committed to making a meaningful difference in our communities through sustainable development initiatives.
          </p>
        </div>

        <div className="text-center mt-12">
          <Link href="/csi">
            <Button className="bg-[#F37022] hover:bg-[#F37022]/90 text-white">
              <FaHandsHelping className="mr-2 h-4 w-4" />
              Explore Our CSI Initiatives
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CSISection;