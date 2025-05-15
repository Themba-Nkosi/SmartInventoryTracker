import React from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FaHandsHelping, FaGraduationCap, FaTools, FaBuilding, FaLeaf } from 'react-icons/fa';

// Sample CSI initiatives (replace with actual initiatives)
const csiInitiatives = [
  {
    id: 1,
    title: 'Education Support Program',
    shortDescription: 'Providing resources and infrastructure to underprivileged schools in local communities.',
    fullDescription: 'Our Education Support Program focuses on improving educational infrastructure in underprivileged communities. We renovate classrooms, provide learning materials, and establish computer labs to enhance the learning environment. By investing in education, we aim to empower the next generation with the skills and knowledge they need to succeed.',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    impact: [
      'Renovated 5 schools across South Africa',
      'Established 3 computer labs in rural schools',
      'Provided learning materials to over 2,000 students',
      'Improved school infrastructure for safer learning environments'
    ],
    category: 'education'
  },
  {
    id: 2,
    title: 'Skills Development Initiative',
    shortDescription: 'Training programs for unemployed youth in construction and maintenance skills.',
    fullDescription: 'Our Skills Development Initiative addresses unemployment by providing practical training in construction and maintenance trades. Participants receive hands-on training in carpentry, plumbing, electrical work, and other in-demand skills. This program aims to create sustainable employment opportunities while addressing the skills shortage in the construction industry.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    impact: [
      'Trained over 150 youth in construction skills',
      '80% employment rate for program graduates',
      'Partnerships with 10 construction companies for job placements',
      'Certification provided upon completion of training'
    ],
    category: 'skills'
  },
  {
    id: 3,
    title: 'Community Building Project',
    shortDescription: 'Renovating and building essential facilities in underserved communities.',
    fullDescription: 'The Community Building Project focuses on constructing and renovating essential community facilities such as community centers, clinics, and recreational spaces. By improving these facilities, we aim to enhance community well-being and create spaces that foster social cohesion and development. Our team works closely with community leaders to identify and address specific needs.',
    image: 'https://images.unsplash.com/photo-1593113598332-cd59a93f9dd6?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    impact: [
      'Built 3 community centers in underserved areas',
      'Renovated 2 local clinics to improve healthcare access',
      'Created 5 recreational spaces for children and youth',
      'Improved living conditions for over 5,000 community members'
    ],
    category: 'community'
  },
  {
    id: 4,
    title: 'Environmental Sustainability Program',
    shortDescription: 'Implementing green building practices and environmental conservation efforts.',
    fullDescription: 'Our Environmental Sustainability Program integrates eco-friendly practices in our construction projects and communities. We implement rainwater harvesting systems, solar power installations, and sustainable waste management solutions. Through tree planting initiatives and environmental education, we promote conservation awareness and responsibility among community members.',
    image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    impact: [
      'Planted over 1,000 trees in urban areas',
      'Installed solar power in 5 community facilities',
      'Implemented rainwater harvesting in 8 schools',
      'Reduced carbon footprint in all construction projects'
    ],
    category: 'environment'
  },
  {
    id: 5,
    title: 'Women in Construction',
    shortDescription: 'Empowering women through specialized training and employment opportunities in construction.',
    fullDescription: "Women in Construction aims to address gender inequality in the industry by providing specialized training and mentorship for women. The program covers technical skills, project management, and leadership development. By creating a supportive environment for women to enter and thrive in construction, we are helping to diversify the workforce and open new career pathways.",
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    impact: [
      'Trained 50+ women in various construction trades',
      'Created mentorship program with 15 industry leaders',
      '75% of graduates secured employment in the sector',
      'Advocacy for gender equality in the construction industry'
    ],
    category: 'skills'
  },
  {
    id: 6,
    title: 'Healthcare Infrastructure Support',
    shortDescription: 'Building and renovating healthcare facilities in rural and underserved areas.',
    fullDescription: 'Our Healthcare Infrastructure Support initiative focuses on improving access to quality healthcare through facility development. We build and renovate clinics, medical storage facilities, and staff accommodation in rural areas. This program addresses the infrastructure gap that often limits healthcare delivery in remote communities, ultimately improving health outcomes for residents.',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    impact: [
      'Built 2 rural clinics serving 10,000+ people',
      'Renovated 3 existing healthcare facilities',
      'Constructed staff accommodation to improve retention',
      'Improved healthcare access for 15+ rural communities'
    ],
    category: 'community'
  }
];

const CSIPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  
  const filteredInitiatives = React.useMemo(() => {
    if (selectedCategory === 'all') {
      return csiInitiatives;
    }
    return csiInitiatives.filter(initiative => initiative.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="pt-24 pb-20">
      <Helmet>
        <title>Corporate Social Investment | SKS Business Solutions</title>
        <meta name="description" content="Discover our corporate social investment initiatives aimed at empowering communities, developing skills, and creating sustainable impact across South Africa." />
      </Helmet>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-[#303030] font-montserrat">
            Corporate Social Investment
          </h1>
          <div className="h-1 w-24 bg-[#F37022] mx-auto my-4 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            At SKS Business Solutions, our CSI initiatives focus on sustainable development, 
            community empowerment, and creating lasting positive impact where we operate.
          </p>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#303030] font-montserrat mb-4">
                Our CSI Approach
              </h2>
              <p className="text-gray-600 mb-4">
                We believe that businesses have a responsibility to contribute positively to society. 
                Our CSI strategy is built on three core pillars:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-[#F37022]/10 p-1 rounded-full mr-3 mt-1">
                    <FaGraduationCap className="h-4 w-4 text-[#F37022]" />
                  </span>
                  <div>
                    <span className="font-medium text-[#303030]">Education & Skills Development</span>
                    <p className="text-sm text-gray-600">
                      Investing in education infrastructure and vocational training to empower future generations.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="bg-[#F37022]/10 p-1 rounded-full mr-3 mt-1">
                    <FaBuilding className="h-4 w-4 text-[#F37022]" />
                  </span>
                  <div>
                    <span className="font-medium text-[#303030]">Community Infrastructure</span>
                    <p className="text-sm text-gray-600">
                      Building and renovating essential facilities to improve quality of life in underserved communities.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="bg-[#F37022]/10 p-1 rounded-full mr-3 mt-1">
                    <FaLeaf className="h-4 w-4 text-[#F37022]" />
                  </span>
                  <div>
                    <span className="font-medium text-[#303030]">Environmental Sustainability</span>
                    <p className="text-sm text-gray-600">
                      Implementing eco-friendly practices and promoting environmental conservation.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-[#303030] mb-4 font-montserrat">Our Impact</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl font-bold text-[#F37022]">10+</div>
                  <div className="text-gray-600 text-sm mt-2">Community Projects</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl font-bold text-[#F37022]">5M+</div>
                  <div className="text-gray-600 text-sm mt-2">Investment (ZAR)</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl font-bold text-[#F37022]">500+</div>
                  <div className="text-gray-600 text-sm mt-2">People Impacted</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl font-bold text-[#F37022]">15+</div>
                  <div className="text-gray-600 text-sm mt-2">Communities Served</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-[#303030] font-montserrat mb-6 text-center">
            Our CSI Initiatives
          </h2>
          
          <Tabs defaultValue="all" className="w-full" onValueChange={setSelectedCategory}>
            <div className="flex justify-center mb-10">
              <TabsList className="bg-gray-100">
                <TabsTrigger value="all">All Initiatives</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="skills">Skills Development</TabsTrigger>
                <TabsTrigger value="community">Community Building</TabsTrigger>
                <TabsTrigger value="environment">Environment</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value={selectedCategory} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredInitiatives.map((initiative) => (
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
                      <CardDescription>{initiative.shortDescription}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <h4 className="font-medium text-sm text-[#303030] mb-2">Impact:</h4>
                      <ul className="text-sm space-y-1">
                        {initiative.impact.slice(0, 2).map((item, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-[#F37022] mr-2">•</span>
                            <span className="text-gray-600">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline" className="border-[#F37022] text-[#F37022] hover:bg-[#F37022] hover:text-white w-full">
                        Learn More
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#303030] font-montserrat mb-4">
              Partner With Us
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We believe in collaboration and welcome partnerships with organizations that share our vision 
              for community development and sustainable impact.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <span className="bg-[#F37022]/10 p-2 rounded-full mr-3">
                    <FaHandsHelping className="h-5 w-5 text-[#F37022]" />
                  </span>
                  Corporate Partners
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Join forces with us to amplify your CSI impact. We offer expertise in project implementation 
                  and community engagement.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Contact Us</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <span className="bg-[#F37022]/10 p-2 rounded-full mr-3">
                    <FaTools className="h-5 w-5 text-[#F37022]" />
                  </span>
                  NGO Collaboration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  We partner with NGOs to leverage our construction and infrastructure expertise in support 
                  of your community projects.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Learn More</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <span className="bg-[#F37022]/10 p-2 rounded-full mr-3">
                    <FaGraduationCap className="h-5 w-5 text-[#F37022]" />
                  </span>
                  Volunteer Program
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Employees and community members can volunteer their time and skills to support 
                  our various CSI initiatives.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Join Us</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CSIPage;