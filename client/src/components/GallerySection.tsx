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
          <div className="h-1 w-24 bg-[#F37022] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Browse our collection of completed projects and work in progress across various sectors.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full" onValueChange={(value) => setSelectedCategory(value as keyof typeof galleryImages)}>
          <div className="flex justify-center mb-10">
            <TabsList className="bg-gray-100">
              <TabsTrigger value="all">All Projects</TabsTrigger>
              <TabsTrigger value="construction">Construction</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.all.map((image) => (
                <Dialog key={image.id}>
                  <DialogTrigger asChild>
                    <div className="overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img 
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="bg-white/90 p-2 rounded-full">
                            <FaCamera className="h-6 w-6 text-[#F37022]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <DialogHeader>
                      <DialogTitle>{image.alt}</DialogTitle>
                      <DialogDescription>
                        Category: {image.category.charAt(0).toUpperCase() + image.category.slice(1)}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-center">
                      <img 
                        src={image.src}
                        alt={image.alt}
                        className="max-h-[70vh] w-auto object-contain rounded-md"
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="construction" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.construction.map((image) => (
                <Dialog key={image.id}>
                  <DialogTrigger asChild>
                    <div className="overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img 
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="bg-white/90 p-2 rounded-full">
                            <FaCamera className="h-6 w-6 text-[#F37022]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <DialogHeader>
                      <DialogTitle>{image.alt}</DialogTitle>
                      <DialogDescription>
                        Category: Construction
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-center">
                      <img 
                        src={image.src}
                        alt={image.alt}
                        className="max-h-[70vh] w-auto object-contain rounded-md"
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.completed.map((image) => (
                <Dialog key={image.id}>
                  <DialogTrigger asChild>
                    <div className="overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img 
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="bg-white/90 p-2 rounded-full">
                            <FaCamera className="h-6 w-6 text-[#F37022]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <DialogHeader>
                      <DialogTitle>{image.alt}</DialogTitle>
                      <DialogDescription>
                        Category: Completed
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-center">
                      <img 
                        src={image.src}
                        alt={image.alt}
                        className="max-h-[70vh] w-auto object-contain rounded-md"
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="maintenance" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.maintenance.map((image) => (
                <Dialog key={image.id}>
                  <DialogTrigger asChild>
                    <div className="overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img 
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="bg-white/90 p-2 rounded-full">
                            <FaCamera className="h-6 w-6 text-[#F37022]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <DialogHeader>
                      <DialogTitle>{image.alt}</DialogTitle>
                      <DialogDescription>
                        Category: Maintenance
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-center">
                      <img 
                        src={image.src}
                        alt={image.alt}
                        className="max-h-[70vh] w-auto object-contain rounded-md"
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="text-center mt-12">
          <Link href="/gallery">
            <Button className="bg-[#F37022] hover:bg-[#F37022]/90 text-white">
              <FaCamera className="mr-2 h-4 w-4" />
              View Full Gallery
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;