import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

// Sample gallery images (replace with actual project images)
const galleryImages = {
  all: [
    { id: 1, src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29uc3RydWN0aW9ufGVufDB8fDB8fHww', alt: 'Construction site with crane', category: 'construction', description: 'Commercial high-rise construction project in Johannesburg CBD.' },
    { id: 2, src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29uc3RydWN0aW9ufGVufDB8fDB8fHww', alt: 'Modern building exterior', category: 'completed', description: 'Completed office complex with contemporary architecture and sustainable features.' },
    { id: 3, src: 'https://images.unsplash.com/photo-1542621334-a254cf47733d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1haW50ZW5hbmNlfGVufDB8fDB8fHww', alt: 'Maintenance worker', category: 'maintenance', description: 'Skilled technician performing regular maintenance on commercial HVAC systems.' },
    { id: 4, src: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29uc3RydWN0aW9ufGVufDB8fDB8fHww', alt: 'Workers at construction site', category: 'construction', description: 'Construction team working on the foundation of a new retail development.' },
    { id: 5, src: 'https://images.unsplash.com/photo-1586152985367-d493a74a3573?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1haW50ZW5hbmNlfGVufDB8fDB8fHww', alt: 'Electrical maintenance', category: 'maintenance', description: 'Electrical system maintenance and upgrades for commercial properties.' },
    { id: 6, src: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFyY2hpdGVjdHVyZXxlbnwwfHwwfHx8MA%3D%3D', alt: 'Completed office building', category: 'completed', description: 'Newly completed corporate headquarters with modern design elements.' },
    { id: 7, src: 'https://images.unsplash.com/photo-1477901492169-d59e6428fc90?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGFyY2hpdGVjdHVyZXxlbnwwfHwwfHx8MA%3D%3D', alt: 'Modern office interior', category: 'completed', description: 'Interior of a completed office space with premium finishes and natural lighting.' },
    { id: 8, src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNvbnN0cnVjdGlvbiUyMHNjYWZmb2xkaW5nfGVufDB8fDB8fHww', alt: 'Scaffolding on high-rise', category: 'construction', description: 'Extensive scaffolding system for high-rise construction project in Cape Town.' },
    { id: 9, src: 'https://images.unsplash.com/photo-1621905252472-943afaa20e20?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVpbGRpbmclMjByZXBhaXJ8ZW58MHx8MHx8fDA%3D', alt: 'Building repairs', category: 'maintenance', description: 'Exterior maintenance and repair work on aging commercial structure.' },
    { id: 10, src: 'https://images.unsplash.com/photo-1599561046251-bfb9465b4c44?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHJhd2luZ3xlbnwwfHwwfHx8MA%3D%3D', alt: 'Blueprint plans', category: 'planning', description: 'Detailed blueprint drawings for upcoming development projects.' },
    { id: 11, src: 'https://images.unsplash.com/photo-1581922819941-6ab31ab79afc?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXJjaGl0ZWN0dXJhbCUyMG1vZGVsfGVufDB8fDB8fHww', alt: 'Architectural model', category: 'planning', description: 'Scale model of proposed mixed-use development in Pretoria.' },
    { id: 12, src: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2Vyc3xlbnwwfHwwfHx8MA%3D%3D', alt: 'Construction team meeting', category: 'team', description: 'SKS Business Solutions team planning session for new commercial project.' },
  ]
};

// Generate filtered categories
const constructionImages = galleryImages.all.filter(img => img.category === 'construction');
const completedImages = galleryImages.all.filter(img => img.category === 'completed');
const maintenanceImages = galleryImages.all.filter(img => img.category === 'maintenance');
const planningImages = galleryImages.all.filter(img => img.category === 'planning');
const teamImages = galleryImages.all.filter(img => img.category === 'team');

// Complete gallery object
const completeGallery = {
  all: galleryImages.all,
  construction: constructionImages,
  completed: completedImages,
  maintenance: maintenanceImages,
  planning: planningImages,
  team: teamImages
};

const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof completeGallery>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  
  // Filter images based on search query
  const filteredImages = React.useMemo(() => {
    if (!searchQuery) return completeGallery[selectedCategory];
    
    return completeGallery[selectedCategory].filter(
      img => img.alt.toLowerCase().includes(searchQuery.toLowerCase()) ||
             img.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [selectedCategory, searchQuery]);

  return (
    <main className="pt-24 pb-20">
      <Helmet>
        <title>Project Gallery | SKS Business Solutions</title>
        <meta name="description" content="Browse our extensive gallery of construction, maintenance, and completed projects across South Africa. See our quality craftsmanship and attention to detail." />
      </Helmet>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-[#303030] font-montserrat">
            Project Gallery
          </h1>
          <div className="h-1 w-24 bg-[#F37022] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of construction and maintenance projects. From commercial buildings to specialized facilities, our work demonstrates quality and expertise.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="w-full md:w-auto">
            <div className="relative">
              <Input
                placeholder="Search gallery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full md:w-80"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-auto flex space-x-2">
            <Select defaultValue="newest" onValueChange={setSortOrder}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="a-z">A to Z</SelectItem>
                <SelectItem value="z-a">Z to A</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Tabs defaultValue="all" className="w-full mb-8" onValueChange={(value) => setSelectedCategory(value as keyof typeof completeGallery)}>
          <div className="flex justify-center mb-10 overflow-x-auto">
            <TabsList className="bg-gray-100">
              <TabsTrigger value="all">All Projects</TabsTrigger>
              <TabsTrigger value="construction">Construction</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
              <TabsTrigger value="planning">Planning & Design</TabsTrigger>
              <TabsTrigger value="team">Our Team</TabsTrigger>
            </TabsList>
          </div>
          
          {Object.keys(completeGallery).map((category) => (
            <TabsContent key={category} value={category} className="mt-0">
              {filteredImages.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredImages.map((image) => (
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
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#F37022]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div className="p-4">
                            <h3 className="font-medium text-[#303030]">{image.alt}</h3>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">{image.description}</p>
                            <div className="mt-2">
                              <span className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full capitalize">
                                {image.category}
                              </span>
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
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex justify-center">
                            <img 
                              src={image.src}
                              alt={image.alt}
                              className="max-h-[60vh] w-auto object-contain rounded-md"
                            />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-[#303030] mb-2">{image.alt}</h3>
                            <p className="text-gray-600 mb-4">{image.description}</p>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label className="text-sm text-gray-500">Category</Label>
                                <p className="font-medium capitalize">{image.category}</p>
                              </div>
                              <div>
                                <Label className="text-sm text-gray-500">Project ID</Label>
                                <p className="font-medium">PR-{image.id.toString().padStart(4, '0')}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 mx-auto text-gray-400 mb-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No images found</h3>
                  <p className="text-gray-500">
                    Try adjusting your search or filter to find what you're looking for.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                  >
                    Clear filters
                  </Button>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </main>
  );
};

export default GalleryPage;