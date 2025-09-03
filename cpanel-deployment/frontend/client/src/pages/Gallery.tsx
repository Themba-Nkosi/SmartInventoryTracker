import React from 'react';
import { Helmet } from 'react-helmet';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const GalleryPage: React.FC = () => {
  return (
    <main className="pt-24 pb-20">
      <Helmet>
        <title>Project Gallery | SKS Business Solutions</title>
        <meta name="description" content="SKS Business Solutions Project Gallery - Coming Soon" />
      </Helmet>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-[#303030] font-montserrat">
            Project Gallery
          </h1>
          <div className="h-1 w-24 bg-[#f47f0e] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our project gallery is currently being updated with the latest images from our work.
          </p>
        </div>
        
        <div className="flex items-center justify-center min-h-[400px]">
          <Card className="w-full max-w-2xl text-center">
            <CardHeader>
              <CardTitle className="text-4xl font-bold text-[#303030] font-montserrat mb-4">
                Coming Soon
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl text-gray-600 mb-6">
                We're preparing an impressive gallery showcasing our latest projects.
              </p>
              <p className="text-gray-500">
                Check back soon to view our construction projects, completed developments, 
                maintenance work, and behind-the-scenes photos from our team.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default GalleryPage;