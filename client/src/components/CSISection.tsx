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
          <div className="h-1 w-24 bg-[#f47f0e] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            At SKS Business Solutions, we believe in giving back to the communities where we operate. 
            Our CSI initiatives focus on sustainable development and empowering local communities.
          </p>
        </div>

        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gray-50 p-16 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-6xl text-[#f47f0e] mb-6">
              <FaHandsHelping className="mx-auto" />
            </div>
            <h3 className="text-3xl font-bold text-[#303030] mb-4 font-montserrat">Coming Soon</h3>
            <p className="text-lg text-gray-600">
              We're working on showcasing our Corporate Social Investment initiatives. 
              Stay tuned for updates on our community impact projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CSISection;