import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { FaBriefcase } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';

// Fallback vacancy data in case CMS is not available
const fallbackVacancies = [
  {
    id: 1,
    title: 'Construction Project Manager',
    location: 'Johannesburg',
    type: 'Full-time',
    department: 'Construction',
    description: 'Experienced project manager needed to oversee commercial construction projects.'
  },
  {
    id: 2,
    title: 'Site Supervisor',
    location: 'Cape Town',
    type: 'Full-time',
    department: 'Construction',
    description: 'Looking for a skilled site supervisor to manage day-to-day construction operations.'
  },
  {
    id: 3,
    title: 'Maintenance Technician',
    location: 'Durban',
    type: 'Contract',
    department: 'Maintenance',
    description: 'Skilled technician needed for commercial property maintenance services.'
  }
];

const VacanciesSection: React.FC = () => {
  // Fetch vacancies from our CMS API
  const { data: vacancies, isLoading, error } = useQuery<any[]>({
    queryKey: ['/api/cms/vacancies'],
    retry: 1
  });

  // If vacancies data is loading or there's an error, use the fallback data
  const vacanciesToDisplay = vacancies || fallbackVacancies;
  
  // Only display up to 3 vacancies on the homepage
  const displayedVacancies = Array.isArray(vacanciesToDisplay) ? vacanciesToDisplay.slice(0, 3) : fallbackVacancies.slice(0, 3);

  return (
    <section id="vacancies" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#303030] font-montserrat">
            Join Our Team
          </h2>
          <div className="h-1 w-24 bg-[#F37022] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're always looking for talented individuals to join our growing team. Check out our current openings below.
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-block w-8 h-8 border-4 border-t-[#F37022] border-r-[#F37022] border-b-transparent border-l-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Loading vacancies...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
            {displayedVacancies.map((vacancy: any) => (
              <div key={vacancy.id} className="bg-gray-50 rounded-lg shadow-sm p-6 border-l-4 border-[#F37022] hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-[#303030]">{vacancy.title}</h3>
                  <span className="bg-[#F37022]/10 text-[#F37022] text-xs px-2 py-1 rounded-full font-medium">
                    {vacancy.type}
                  </span>
                </div>
                {vacancy.department && (
                  <div className="text-gray-500 mb-2 flex items-center text-sm">
                    <FaBriefcase className="h-3 w-3 mr-1" />
                    {vacancy.department}
                  </div>
                )}
                <div className="text-gray-500 mb-4 flex items-center text-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {vacancy.location}
                </div>
                <p className="text-gray-600 mb-6">
                  {vacancy.description}
                </p>
                <Link href={`/vacancies/${vacancy.id}`}>
                  <Button variant="outline" className="border-[#F37022] text-[#F37022] hover:bg-[#F37022] hover:text-white w-full">
                    View Details
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-8">
          <Link href="/vacancies">
            <Button className="bg-[#F37022] hover:bg-[#F37022]/90 text-white">
              <FaBriefcase className="mr-2 h-4 w-4" />
              View All Vacancies
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default VacanciesSection;