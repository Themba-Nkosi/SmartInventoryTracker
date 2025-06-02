import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from '@/hooks/use-toast';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';

// Simple admin login form
const AdminLogin: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
        credentials: 'include'
      });

      if (response.ok) {
        toast({ title: "Success", description: "Logged in successfully" });
        onLogin();
      } else {
        toast({ title: "Error", description: "Invalid credentials", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Login failed", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Admin Login</CardTitle>
          <CardDescription>Enter your credentials to access the admin panel</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-[#F37022] hover:bg-[#e5641e]"
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

// Vacancy form component
const VacancyForm: React.FC<{
  vacancy?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading: boolean;
}> = ({ vacancy, onSubmit, onCancel, isLoading }) => {
  const [title, setTitle] = useState(vacancy?.title || '');
  const [description, setDescription] = useState(vacancy?.description || '');
  const [location, setLocation] = useState(vacancy?.location || '');
  const [type, setType] = useState(vacancy?.type || '');
  const [salary, setSalary] = useState(vacancy?.salary || '');
  const [requirements, setRequirements] = useState(vacancy?.requirements || '');
  const [isActive, setIsActive] = useState(vacancy?.isActive ?? true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title,
      description,
      location,
      type,
      salary,
      requirements,
      isActive,
    });
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{vacancy ? "Edit Vacancy" : "Add New Vacancy"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Job Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Site Manager"
                required
              />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Johannesburg"
                required
              />
            </div>
            <div>
              <Label htmlFor="type">Employment Type</Label>
              <Input
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                placeholder="e.g. Full-time, Contract"
                required
              />
            </div>
            <div>
              <Label htmlFor="salary">Salary</Label>
              <Input
                id="salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="e.g. R25,000 - R35,000"
                required
              />
            </div>
          </div>
          <div>
            <Label htmlFor="description">Job Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the role and responsibilities..."
              rows={4}
              required
            />
          </div>
          <div>
            <Label htmlFor="requirements">Requirements</Label>
            <Textarea
              id="requirements"
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="List qualifications, experience, and skills required..."
              rows={4}
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="active"
              checked={isActive}
              onCheckedChange={setIsActive}
            />
            <Label htmlFor="active">Make this vacancy visible on the website</Label>
          </div>
          <div className="flex gap-2">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-[#F37022] hover:bg-[#e5641e]"
            >
              {isLoading ? "Saving..." : vacancy ? "Update Vacancy" : "Add Vacancy"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

// Vacancies management component
const VacanciesManagement: React.FC = () => {
  const [isAddingVacancy, setIsAddingVacancy] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState<any>(null);
  const { toast } = useToast();

  // Query to fetch vacancies
  const { data: vacancies, isLoading, refetch } = useQuery({
    queryKey: ['/api/admin/vacancies'],
    queryFn: async () => {
      const response = await fetch('/api/admin/vacancies', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to fetch vacancies');
      return response.json();
    },
  });

  // Add vacancy
  const addVacancy = async (data: any) => {
    try {
      const response = await fetch('/api/admin/vacancies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to add vacancy');
      toast({ title: "Success", description: "Vacancy added successfully" });
      setIsAddingVacancy(false);
      refetch();
    } catch (error) {
      toast({ title: "Error", description: "Failed to add vacancy", variant: "destructive" });
    }
  };

  // Update vacancy
  const updateVacancy = async (id: number, data: any) => {
    try {
      const response = await fetch(`/api/admin/vacancies/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to update vacancy');
      toast({ title: "Success", description: "Vacancy updated successfully" });
      setEditingVacancy(null);
      refetch();
    } catch (error) {
      toast({ title: "Error", description: "Failed to update vacancy", variant: "destructive" });
    }
  };

  // Delete vacancy
  const deleteVacancy = async (id: number) => {
    try {
      const response = await fetch(`/api/admin/vacancies/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to delete vacancy');
      toast({ title: "Success", description: "Vacancy deleted successfully" });
      refetch();
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete vacancy", variant: "destructive" });
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-10">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#F37022] mx-auto mb-4"></div>
        <p className="text-gray-500">Loading vacancies...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Manage Vacancies</h2>
        <Button 
          onClick={() => setIsAddingVacancy(true)}
          className="bg-[#F37022] hover:bg-[#e5641e]"
        >
          Add New Vacancy
        </Button>
      </div>

      {(isAddingVacancy || editingVacancy) && (
        <VacancyForm
          vacancy={editingVacancy}
          onSubmit={(data) => {
            if (editingVacancy) {
              updateVacancy(editingVacancy.id, data);
            } else {
              addVacancy(data);
            }
          }}
          onCancel={() => {
            setIsAddingVacancy(false);
            setEditingVacancy(null);
          }}
          isLoading={false}
        />
      )}

      {vacancies && vacancies.length > 0 ? (
        <div className="grid gap-4">
          {vacancies.map((vacancy: any) => (
            <div key={vacancy.id} className="border rounded-lg p-4 bg-white shadow-sm">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{vacancy.title}</h3>
                  <p className="text-gray-600 mb-2">{vacancy.location}</p>
                  <p className="text-gray-700 mb-2">{vacancy.description}</p>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p><strong>Type:</strong> {vacancy.type}</p>
                    <p><strong>Salary:</strong> {vacancy.salary}</p>
                    <p><strong>Requirements:</strong> {vacancy.requirements}</p>
                    <p><strong>Status:</strong> 
                      <span className={`ml-1 px-2 py-1 rounded-full text-xs ${
                        vacancy.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {vacancy.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingVacancy(vacancy)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteVacancy(vacancy.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-gray-500">No vacancies found. Add your first job posting!</p>
        </div>
      )}
    </div>
  );
};

// Main admin panel
const AdminPanelSimple: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    // Check if user is already logged in
    fetch('/api/admin/session', {
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        setIsAuthenticated(data.authenticated);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#F37022]"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Admin Panel - SKS Business Solutions</title>
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#303030]">Admin Panel</h1>
          <Button 
            variant="outline"
            onClick={() => {
              fetch('/api/admin/logout', { method: 'POST' })
                .then(() => setIsAuthenticated(false));
            }}
          >
            Logout
          </Button>
        </div>

        <Tabs defaultValue="vacancies" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="vacancies">Vacancies</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
            <TabsTrigger value="csi">CSI Initiatives</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="vacancies" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <VacanciesManagement />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gallery" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-20">
                  <p className="text-gray-500">Gallery management coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="csi" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-20">
                  <p className="text-gray-500">CSI initiatives management coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="messages" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-20">
                  <p className="text-gray-500">Messages management coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanelSimple;