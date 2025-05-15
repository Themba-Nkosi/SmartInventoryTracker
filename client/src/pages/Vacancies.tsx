import React from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Sample vacancy data (replace with real data from your backend)
const vacancies = [
  {
    id: 1,
    title: 'Construction Project Manager',
    location: 'Johannesburg',
    type: 'Full-time',
    department: 'Construction',
    salary: 'R35,000 - R50,000 per month',
    experience: '5+ years',
    posted: '2 weeks ago',
    description: 'We are seeking an experienced Construction Project Manager to oversee commercial construction projects. The ideal candidate will have a proven track record in managing construction projects from inception to completion.',
    responsibilities: [
      'Develop and execute project management plans for construction projects',
      'Coordinate with architects, engineers, and contractors to ensure project success',
      'Monitor project progress and make adjustments as necessary',
      'Ensure compliance with building codes, regulations, and safety standards',
      'Manage project budgets and resources effectively',
      'Provide regular status updates to key stakeholders'
    ],
    requirements: [
      'Bachelor\'s degree in Construction Management, Civil Engineering, or related field',
      'Minimum 5 years of experience in construction project management',
      'Strong knowledge of construction methods, materials, and regulations',
      'Excellent organizational and leadership skills',
      'Proficient in construction management software',
      'Valid driver\'s license and willingness to travel to project sites'
    ]
  },
  {
    id: 2,
    title: 'Site Supervisor',
    location: 'Cape Town',
    type: 'Full-time',
    department: 'Construction',
    salary: 'R25,000 - R35,000 per month',
    experience: '3+ years',
    posted: '1 week ago',
    description: 'We are looking for a skilled Site Supervisor to manage day-to-day construction operations. This role is critical in ensuring projects are completed on time, within budget, and to the required quality standards.',
    responsibilities: [
      'Oversee daily construction activities at the project site',
      'Coordinate and direct workers and subcontractors',
      'Ensure all work meets quality standards and specifications',
      'Monitor site safety and enforce safety protocols',
      'Track progress and report any delays or issues',
      'Manage material deliveries and inventory'
    ],
    requirements: [
      'Minimum 3 years of experience as a Site Supervisor in construction',
      'Strong knowledge of construction techniques and building codes',
      'Ability to read and interpret construction drawings',
      'Excellent communication and leadership skills',
      'Safety certification (OHSA or equivalent)',
      'Problem-solving mindset and ability to work under pressure'
    ]
  },
  {
    id: 3,
    title: 'Maintenance Technician',
    location: 'Durban',
    type: 'Contract',
    department: 'Maintenance',
    salary: 'R18,000 - R25,000 per month',
    experience: '2+ years',
    posted: '3 days ago',
    description: 'We are seeking a skilled Maintenance Technician to join our team for commercial property maintenance services. This role involves handling various maintenance tasks and ensuring facilities remain in optimal condition.',
    responsibilities: [
      'Perform routine and preventive maintenance on building systems',
      'Diagnose and repair electrical, plumbing, and HVAC issues',
      'Respond to emergency maintenance requests',
      'Maintain maintenance logs and records',
      'Ensure compliance with safety standards and regulations',
      'Coordinate with contractors for specialized maintenance tasks'
    ],
    requirements: [
      'Minimum 2 years of experience in facility maintenance',
      'Technical certification in electrical, plumbing, or HVAC systems',
      'Knowledge of building maintenance practices and procedures',
      'Ability to use hand and power tools safely',
      'Good problem-solving and communication skills',
      'Flexibility to work evenings and weekends when required'
    ]
  },
  {
    id: 4,
    title: 'Estimator',
    location: 'Johannesburg',
    type: 'Full-time',
    department: 'Finance',
    salary: 'R30,000 - R40,000 per month',
    experience: '3+ years',
    posted: '5 days ago',
    description: 'We are looking for an Estimator to prepare cost estimates for construction projects. The ideal candidate will have experience in quantity surveying and cost analysis for commercial construction projects.',
    responsibilities: [
      'Analyze project drawings and specifications to prepare accurate cost estimates',
      'Conduct site visits to evaluate project requirements',
      'Coordinate with suppliers and subcontractors to obtain pricing information',
      'Prepare detailed cost breakdowns for project proposals',
      'Review estimates and make adjustments as necessary',
      'Support the bidding process for new projects'
    ],
    requirements: [
      'Bachelor\'s degree in Quantity Surveying, Construction Management, or related field',
      'Minimum 3 years of experience in construction estimating',
      'Proficiency in estimating software and Microsoft Excel',
      'Strong analytical and mathematical skills',
      'Attention to detail and accuracy',
      'Knowledge of construction methods and materials'
    ]
  },
  {
    id: 5,
    title: 'Health & Safety Officer',
    location: 'Pretoria',
    type: 'Full-time',
    department: 'Health & Safety',
    salary: 'R25,000 - R35,000 per month',
    experience: '3+ years',
    posted: '1 week ago',
    description: 'We are seeking a Health & Safety Officer to ensure compliance with health and safety regulations on construction sites. The ideal candidate will be passionate about maintaining a safe working environment and preventing workplace accidents.',
    responsibilities: [
      'Conduct regular safety inspections at construction sites',
      'Identify potential hazards and recommend corrective actions',
      'Develop and implement safety policies and procedures',
      'Conduct safety training for employees and contractors',
      'Investigate accidents and incidents to determine root causes',
      'Prepare and maintain safety documentation and reports'
    ],
    requirements: [
      'NEBOSH certification or equivalent health and safety qualification',
      'Minimum 3 years of experience as a Safety Officer in construction',
      'Thorough knowledge of health and safety regulations',
      'Strong communication and training skills',
      'Ability to influence and promote a safety culture',
      'Computer literacy and report writing skills'
    ]
  }
];

const VacanciesPage: React.FC = () => {
  const [selectedVacancy, setSelectedVacancy] = React.useState(vacancies[0]);
  const [filter, setFilter] = React.useState("all");
  
  const filteredVacancies = React.useMemo(() => {
    if (filter === "all") return vacancies;
    return vacancies.filter(v => v.department.toLowerCase() === filter.toLowerCase());
  }, [filter]);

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
                  <Label htmlFor="department">Department</Label>
                  <Select defaultValue="all" onValueChange={setFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="construction">Construction</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="finance">Finance & Administration</SelectItem>
                      <SelectItem value="health & safety">Health & Safety</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="johannesburg">Johannesburg</SelectItem>
                      <SelectItem value="cape town">Cape Town</SelectItem>
                      <SelectItem value="durban">Durban</SelectItem>
                      <SelectItem value="pretoria">Pretoria</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="type">Job Type</Label>
                  <Select defaultValue="all">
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
                {filteredVacancies.map((vacancy) => (
                  <Card key={vacancy.id} className={`cursor-pointer hover:border-[#F37022]/40 transition-colors ${selectedVacancy.id === vacancy.id ? 'border-[#F37022]' : ''}`} onClick={() => setSelectedVacancy(vacancy)}>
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
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          {vacancy.department}
                        </span>
                        <span className="flex items-center text-sm">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Posted {vacancy.posted}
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
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {selectedVacancy.type}
                      </span>
                      <span className="flex items-center text-sm text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {selectedVacancy.salary}
                      </span>
                    </div>
                  </div>
                  <Button className="bg-[#F37022] hover:bg-[#F37022]/90 text-white">
                    Apply Now
                  </Button>
                </div>
                
                <Tabs defaultValue="description">
                  <TabsList>
                    <TabsTrigger value="description">Description</TabsTrigger>
                    <TabsTrigger value="responsibilities">Responsibilities</TabsTrigger>
                    <TabsTrigger value="requirements">Requirements</TabsTrigger>
                  </TabsList>
                  <TabsContent value="description" className="mt-6">
                    <h3 className="text-xl font-semibold text-[#303030] mb-3">Job Description</h3>
                    <p className="text-gray-600 mb-4">{selectedVacancy.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      <div className="bg-gray-50 p-4 rounded-md">
                        <h4 className="font-medium text-[#303030] mb-2">Experience</h4>
                        <p className="text-gray-600">{selectedVacancy.experience}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-md">
                        <h4 className="font-medium text-[#303030] mb-2">Department</h4>
                        <p className="text-gray-600">{selectedVacancy.department}</p>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="responsibilities" className="mt-6">
                    <h3 className="text-xl font-semibold text-[#303030] mb-3">Key Responsibilities</h3>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      {selectedVacancy.responsibilities.map((responsibility, index) => (
                        <li key={index}>{responsibility}</li>
                      ))}
                    </ul>
                  </TabsContent>
                  <TabsContent value="requirements" className="mt-6">
                    <h3 className="text-xl font-semibold text-[#303030] mb-3">Requirements</h3>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      {selectedVacancy.requirements.map((requirement, index) => (
                        <li key={index}>{requirement}</li>
                      ))}
                    </ul>
                  </TabsContent>
                </Tabs>
                
                <div className="border-t border-gray-200 mt-8 pt-8">
                  <h3 className="text-xl font-semibold text-[#303030] mb-4">Apply for this position</h3>
                  <Button className="bg-[#F37022] hover:bg-[#F37022]/90 text-white">
                    Apply Now
                  </Button>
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