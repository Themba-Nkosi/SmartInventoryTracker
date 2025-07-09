import React, { useState, useEffect } from 'react';
import { Calendar, Coins, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import joshcoLogo from "@assets/square_jos.jpg";
import mvulaLogo from "@assets/mvulatrust-logo.b2a2681b.png";
import sksLogo from "@assets/PNG GREY.png";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from '@/components/ui/badge';
import { useQuery } from '@tanstack/react-query';

// Enhanced Project Card Props with Gallery and Details
interface ProjectCardProps {
  title: string;
  client: string;
  description: string;
  duration: string;
  value: string;
  category: string;
  images: string[];
  completion: string;
  highlighted?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  client,
  description,
  duration,
  value,
  category,
  images,
  completion,
  highlighted = false
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    if (images && images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (images && images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  // Map image names to imported logos
  const getClientLogo = (imageName: string) => {
    if (imageName === "square_jos.jpg") return joshcoLogo;
    if (imageName === "mvulatrust-logo.b2a2681b.png") return mvulaLogo;
    if (imageName === "PNG GREY.png") return sksLogo;
    return sksLogo; // default to SKS logo for all projects
  };

  const imageList = images && images.length > 0 ? images.map(getClientLogo) : [joshcoLogo];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className={`${highlighted ? 'bg-gradient-to-br from-[#F37022] to-[#e5641e] border-2 border-[#F37022] shadow-2xl' : 'bg-[#303030]'} rounded-lg overflow-hidden shadow-lg cursor-pointer hover:shadow-xl transition-shadow duration-300 h-full flex flex-col`}>
          <div className="relative h-48 overflow-hidden bg-white flex items-center justify-center p-6">
            <img 
              src={imageList[0]} 
              alt={`${client} logo`}
              className="max-w-full max-h-full object-contain"
            />
            <div className="absolute top-2 right-2">
              <Badge variant="outline" className="bg-[#F37022]/80 text-white border-none">
                {category}
              </Badge>
            </div>
            {highlighted && (
              <div className="absolute top-2 left-2">
                <Badge variant="outline" className="bg-yellow-500 text-black border-none font-bold">
                  Featured Project
                </Badge>
              </div>
            )}
          </div>
          <div className="p-5 flex-grow flex flex-col">
            <div className="mb-2">
              <h3 className="text-xl font-bold text-[#F37022] mb-1">{title}</h3>
              <p className="text-white/70 text-sm mb-3">Client: {client}</p>
            </div>
            <p className="text-white/80 text-sm mb-4 flex-grow">{description}</p>
            <div className="mt-auto">
              <div className="flex justify-between items-center text-xs text-white/60 mb-2">
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" /> {duration}
                </div>
                <div className="flex items-center">
                  <Coins className="h-3 w-3 mr-1" /> {value}
                </div>
              </div>
              <Button variant="outline" className="w-full text-[#F37022] border-[#F37022] hover:bg-[#F37022] hover:text-white">
                View Details
              </Button>
            </div>
          </div>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl bg-[#303030] text-white border-[#F37022]/20 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-[#F37022]">{title}</DialogTitle>
          <DialogDescription className="text-white/70">
            Client: {client} | Completed: {completion}
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div className="relative">
            <div className="relative h-[300px] overflow-hidden rounded-md">
              <img 
                src={imageList[currentImageIndex]} 
                alt={`${title} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              {imageList.length > 1 && (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevImage(); }} 
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full text-white hover:bg-black/60"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextImage(); }} 
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full text-white hover:bg-black/60"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
                    {imageList.map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`w-2 h-2 rounded-full ${idx === currentImageIndex ? 'bg-[#F37022]' : 'bg-white/40'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {imageList.slice(0, 5).map((src, idx) => (
                <button 
                  key={idx} 
                  onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                  className={`w-12 h-12 overflow-hidden rounded ${idx === currentImageIndex ? 'ring-2 ring-[#F37022]' : 'opacity-70'}`}
                >
                  <img src={src} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
              {imageList.length > 5 && (
                <div className="w-12 h-12 bg-black/50 rounded flex items-center justify-center text-white text-xs">
                  +{imageList.length - 5}
                </div>
              )}
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <h4 className="text-[#F37022] font-semibold mb-1">Project Details</h4>
              <p className="text-white/80 text-sm">{description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/20 p-3 rounded-md">
                <h5 className="text-xs text-white/60 mb-1">Duration</h5>
                <div className="flex items-center text-white">
                  <Calendar className="h-4 w-4 mr-2 text-[#F37022]" /> {duration}
                </div>
              </div>
              <div className="bg-black/20 p-3 rounded-md">
                <h5 className="text-xs text-white/60 mb-1">Project Value</h5>
                <div className="flex items-center text-white">
                  <Coins className="h-4 w-4 mr-2 text-[#F37022]" /> {value}
                </div>
              </div>
              <div className="bg-black/20 p-3 rounded-md">
                <h5 className="text-xs text-white/60 mb-1">Category</h5>
                <Badge variant="outline" className="bg-[#F37022]/80 text-white border-none">
                  {category}
                </Badge>
              </div>
              <div className="bg-black/20 p-3 rounded-md">
                <h5 className="text-xs text-white/60 mb-1">Completion</h5>
                <p className="text-white">{completion}</p>
              </div>
            </div>
            <Link href="/gallery" className="inline-flex items-center text-[#F37022] hover:underline text-sm">
              View More Projects <ExternalLink className="ml-1 h-3 w-3" />
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Fallback projects data
const fallbackProjects = [
  {
    title: "City Center Renovation",
    client: "Johannesburg Metropolitan Council",
    description: "Complete renovation of the downtown administrative building, including structural repairs, electrical upgrades, and interior modernization.",
    duration: "18 months",
    value: "R12.5 million",
    category: "Building Construction",
    completion: "December 2023",
    images: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531094756474-079221373175?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    title: "Community Hospital Plumbing System",
    client: "Provincial Health Department",
    description: "Installation of new plumbing infrastructure across a 150-bed community hospital, ensuring compliance with latest health regulations.",
    duration: "6 months",
    value: "R4.2 million",
    category: "Plumbing",
    completion: "March 2023",
    images: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581094794329-c8112a37ff15?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    title: "Municipal Road Maintenance Project",
    client: "Pretoria Department of Transportation",
    description: "Comprehensive maintenance and repair of 15km of municipal roads, including drainage systems and safety barriers.",
    duration: "8 months",
    value: "R7.8 million",
    category: "Civil Maintenance",
    completion: "August 2022",
    images: [
      "https://images.unsplash.com/photo-1545127398-14699f92334b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523715655481-23f5c477fb42?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512187849-463fdb898f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    title: "Industrial Complex Electrical Systems",
    client: "Durban Manufacturing Hub",
    description: "Upgrade of the electrical infrastructure for a major industrial complex, featuring smart energy solutions and backup systems.",
    duration: "12 months",
    value: "R9.4 million",
    category: "Electrical Maintenance",
    completion: "May 2023",
    images: [
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1631072420439-d3aa6f4d4592?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  }
];

const ProjectsSection: React.FC = () => {
  // Fetch projects from our CMS API
  const { data: projects, isLoading, error } = useQuery<any[]>({
    queryKey: ['/api/cms/projects'],
    retry: 1
  });

  // If projects data is loading or there's an error, use the fallback data
  // Ensure we have an array of projects
  const projectsToDisplay = Array.isArray(projects) ? projects : fallbackProjects;

  return (
    <section id="projects" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4">Project <span className="text-[#F37022]">Experience</span></h2>
          <p className="max-w-3xl mx-auto text-lg">Over 50 projects completed worth R300M+ across healthcare, infrastructure, education, and municipal sectors.</p>
        </div>
        
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-block w-8 h-8 border-4 border-t-[#F37022] border-r-[#F37022] border-b-transparent border-l-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Loading projects...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projectsToDisplay.map((project: any, index: number) => (
              <ProjectCard 
                key={index}
                {...project}
                highlighted={project.highlighted}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
