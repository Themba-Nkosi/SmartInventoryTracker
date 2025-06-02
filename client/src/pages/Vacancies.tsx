import React from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from '@tanstack/react-query';

const VacanciesPage: React.FC = () => {
  // Fetch vacancies from API
  const { data: vacancies = [], isLoading, error } = useQuery({
    queryKey: ['/api/public/vacancies'],
    queryFn: async () => {
      const response = await fetch('/api/public/vacancies');
      if (!response.ok) throw new Error('Failed to fetch vacancies');
      return response.json();
    },
  });

  const [selectedVacancy, setSelectedVacancy] = React.useState<any>(null);
  const [filter, setFilter] = React.useState("all");

  // Set first vacancy as selected when data loads
  React.useEffect(() => {
    if (vacancies.length > 0 && !selectedVacancy) {
      setSelectedVacancy(vacancies[0]);
    }
  }, [vacancies, selectedVacancy]);
  
  const filteredVacancies = React.useMemo(() => {
    if (filter === "all") return vacancies;
    return vacancies.filter((v: any) => v.type?.toLowerCase().includes(filter.toLowerCase()));
  }, [filter, vacancies]);

  if (isLoading) {
    return (
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F37022] mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading career opportunities...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-red-600">Failed to load vacancies. Please try again later.</p>
          </div>
        </div>
      </main>
    );
  }

  if (vacancies.length === 0) {
    return (
      <main className="pt-24 pb-20">
        <Helmet>
          <title>Career Opportunities | SKS Business Solutions</title>
          <meta name="description" content="Explore career opportunities at SKS Business Solutions. Join our team of dedicated professionals in construction and maintenance services." />
        </Helmet>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-5xl font-bold text-[#303030] font-montserrat">
              Career Opportunities
            </h1>
            <div className="h-1 w-24 bg-[#F37022] mx-auto my-4 rounded-full"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Join our team of dedicated professionals and build your career with one of South Africa's growing construction and maintenance service providers.
            </p>
          </div>
          
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-[#303030] mb-4">No Current Openings</h2>
            <p className="text-gray-600 mb-6">
              We don't have any open positions at the moment, but we're always looking for talented individuals to join our team.
            </p>
            <div className="bg-white rounded-lg shadow-sm p-6 max-w-md mx-auto">
              <h3 className="text-lg font-semibold text-[#303030] mb-4">Get Job Alerts</h3>
              <p className="text-sm text-gray-600 mb-4">
                Be the first to know when new opportunities become available
              </p>
              <div className="space-y-3">
                <Input placeholder="Your Email Address" />
                <Button className="w-full bg-[#F37022] hover:bg-[#F37022]/90 text-white">
                  Subscribe to Alerts
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-20">
      <Helmet>
        <title>Career Opportunities | SKS Business Solutions</title>
        <meta name="description" content="Explore career opportunities at SKS Business Solutions. Join our team of dedicated professionals in construction and maintenance services." />
      </Helmet>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-[#303030] font-montserrat">
            Career Opportunities
          </h1>
          <div className="h-1 w-24 bg-[#F37022] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join our team of dedicated professionals and build your career with one of South Africa's growing construction and maintenance service providers.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-xl font-semibold text-[#303030] mb-4">Filter Vacancies</h3>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="type">Job Type</Label>
                  <Select defaultValue="all" onValueChange={setFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="full-time">Full-time</SelectItem>
                      <SelectItem value="part-time">Part-time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="border-t border-gray-200 my-6 pt-6">
                <h3 className="text-lg font-semibold text-[#303030] mb-4">Get Job Alerts</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Stay updated with our latest career opportunities
                </p>
                <div className="space-y-3">
                  <Input placeholder="Your Email Address" />
                  <Button className="w-full bg-[#F37022] hover:bg-[#F37022]/90 text-white">
                    Subscribe to Alerts
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-2xl font-bold text-[#303030] mb-4">Available Positions</h2>
              <p className="text-gray-600 mb-6">
                We found {filteredVacancies.length} matching positions
              </p>
              
              <div className="space-y-4">
                {filteredVacancies.map((vacancy: any) => (
                  <Card key={vacancy.id} className={`cursor-pointer hover:border-[#F37022]/40 transition-colors ${selectedVacancy?.id === vacancy.id ? 'border-[#F37022]' : ''}`} onClick={() => setSelectedVacancy(vacancy)}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-xl font-semibold text-[#303030]">{vacancy.title}</CardTitle>
                        <span className="bg-[#F37022]/10 text-[#F37022] text-xs px-2 py-1 rounded-full font-medium">
                          {vacancy.type}
                        </span>
                      </div>
                      <CardDescription className="flex flex-wrap gap-x-4 gap-y-2 mt-1">
                        <span className="flex items-center text-sm">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {vacancy.location}
                        </span>
                        <span className="flex items-center text-sm">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                          </svg>
                          {vacancy.salary}
                        </span>
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
            
            {selectedVacancy && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-[#303030]">{selectedVacancy.title}</h2>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
                      <span className="flex items-center text-sm text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {selectedVacancy.location}
                      </span>
                      <span className="flex items-center text-sm text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                        </svg>
                        {selectedVacancy.salary}
                      </span>
                      <span className="bg-[#F37022]/10 text-[#F37022] text-xs px-2 py-1 rounded-full font-medium">
                        {selectedVacancy.type}
                      </span>
                    </div>
                  </div>
                  <Button className="bg-[#F37022] hover:bg-[#F37022]/90 text-white">
                    Apply Now
                  </Button>
                </div>
                
                <div className="prose max-w-none">
                  <h3 className="text-lg font-semibold text-[#303030] mb-3">Job Description</h3>
                  <p className="text-gray-700 mb-6">{selectedVacancy.description}</p>
                  
                  <h3 className="text-lg font-semibold text-[#303030] mb-3">Requirements</h3>
                  <div className="text-gray-700 whitespace-pre-line">{selectedVacancy.requirements}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default VacanciesPage;