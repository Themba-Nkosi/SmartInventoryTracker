import React, { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { FaCamera } from 'react-icons/fa';

// Sample gallery images (replace with actual project images)
const galleryImages = {
  all: [
    { id: 1, src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29uc3RydWN0aW9ufGVufDB8fDB8fHww', alt: 'Construction site with crane', category: 'construction' },
    { id: 2, src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29uc3RydWN0aW9ufGVufDB8fDB8fHww', alt: 'Modern building exterior', category: 'completed' },
    { id: 3, src: 'https://images.unsplash.com/photo-1542621334-a254cf47733d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1haW50ZW5hbmNlfGVufDB8fDB8fHww', alt: 'Maintenance worker', category: 'maintenance' },
    { id: 4, src: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29uc3RydWN0aW9ufGVufDB8fDB8fHww', alt: 'Workers at construction site', category: 'construction' },
    { id: 5, src: 'https://images.unsplash.com/photo-1586152985367-d493a74a3573?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1haW50ZW5hbmNlfGVufDB8fDB8fHww', alt: 'Electrical maintenance', category: 'maintenance' },
    { id: 6, src: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFyY2hpdGVjdHVyZXxlbnwwfHwwfHx8MA%3D%3D', alt: 'Completed office building', category: 'completed' },
  ],
  construction: [
    { id: 1, src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29uc3RydWN0aW9ufGVufDB8fDB8fHww', alt: 'Construction site with crane', category: 'construction' },
    { id: 4, src: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29uc3RydWN0aW9ufGVufDB8fDB8fHww', alt: 'Workers at construction site', category: 'construction' },
  ],
  completed: [
    { id: 2, src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29uc3RydWN0aW9ufGVufDB8fDB8fHww', alt: 'Modern building exterior', category: 'completed' },
    { id: 6, src: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFyY2hpdGVjdHVyZXxlbnwwfHwwfHx8MA%3D%3D', alt: 'Completed office building', category: 'completed' },
  ],
  maintenance: [
    { id: 3, src: 'https://images.unsplash.com/photo-1542621334-a254cf47733d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1haW50ZW5hbmNlfGVufDB8fDB8fHww', alt: 'Maintenance worker', category: 'maintenance' },
    { id: 5, src: 'https://images.unsplash.com/photo-1586152985367-d493a74a3573?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1haW50ZW5hbmNlfGVufDB8fDB8fHww', alt: 'Electrical maintenance', category: 'maintenance' },
  ],
};

interface ImageModalProps {
  image: {
    src: string;
    alt: string;
  };
  isOpen: boolean;
  onClose: () => void;
}

const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof galleryImages>('all');

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#303030] font-montserrat">
            Project Gallery
          </h2>
          <div className="h-1 w-24 bg-[#f47f0e] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Browse our collection of completed projects and work in progress across various sectors.
          </p>
        </div>

        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white p-16 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-6xl text-[#f47f0e] mb-6">
              <FaCamera className="mx-auto" />
            </div>
            <h3 className="text-3xl font-bold text-[#303030] mb-4 font-montserrat">Coming Soon</h3>
            <p className="text-lg text-gray-600">
              We're preparing our project gallery to showcase our completed work. 
              Check back soon to see photos from our construction and maintenance projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;