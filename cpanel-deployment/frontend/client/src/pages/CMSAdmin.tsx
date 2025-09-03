import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from '@/hooks/use-toast';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { 
  Trash2, 
  Edit, 
  Plus, 
  Briefcase, 
  Camera, 
  Heart,
  LogOut,
  Save,
  X
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

// Types
interface Vacancy {
  id?: number;
  title: string;
  description: string;
  location: string;
  type: string;
  salary: string;
  requirements: string;
  isActive: boolean;
}

interface Project {
  id?: number;
  title: string;
  client: string;
  description: string;
  duration: string;
  value: string;
  category: string;
  completion: string;
  isActive: boolean;
}

interface CsiInitiative {
  id?: number;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  isActive: boolean;
}

// Login Component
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
        toast({ title: "Login successful" });
        onLogin();
      } else {
        toast({ title: "Invalid credentials", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Login failed", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-[#f47f0e]">SKS CMS</CardTitle>
          <CardDescription>Content Management System</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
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
                placeholder="Password"
                required
              />
            </div>
            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-[#f47f0e] hover:bg-[#e5641e]"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

// Vacancy Form
const VacancyForm: React.FC<{
  vacancy?: Vacancy;
  onSubmit: (data: Omit<Vacancy, 'id'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}> = ({ vacancy, onSubmit, onCancel, isLoading = false }) => {
  const [formData, setFormData] = useState<Omit<Vacancy, 'id'>>({
    title: vacancy?.title || '',
    description: vacancy?.description || '',
    location: vacancy?.location || '',
    type: vacancy?.type || '',
    salary: vacancy?.salary || '',
    requirements: vacancy?.requirements || '',
    isActive: vacancy?.isActive ?? true,
  });

  const handleChange = (field: keyof Omit<Vacancy, 'id'>, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{vacancy ? "Edit Vacancy" : "Add New Vacancy"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Job Title</Label>
              <Input
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="e.g. Site Manager"
                required
              />
            </div>
            <div>
              <Label>Location</Label>
              <Input
                value={formData.location}
                onChange={(e) => handleChange('location', e.target.value)}
                placeholder="e.g. Johannesburg"
                required
              />
            </div>
            <div>
              <Label>Employment Type</Label>
              <Input
                value={formData.type}
                onChange={(e) => handleChange('type', e.target.value)}
                placeholder="e.g. Full-time"
                required
              />
            </div>
            <div>
              <Label>Salary</Label>
              <Input
                value={formData.salary}
                onChange={(e) => handleChange('salary', e.target.value)}
                placeholder="e.g. R25,000 - R35,000"
                required
              />
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Job description..."
              rows={4}
              required
            />
          </div>
          <div>
            <Label>Requirements</Label>
            <Textarea
              value={formData.requirements}
              onChange={(e) => handleChange('requirements', e.target.value)}
              placeholder="Job requirements..."
              rows={3}
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              checked={formData.isActive}
              onCheckedChange={(checked) => handleChange('isActive', checked)}
            />
            <Label>Publish this vacancy</Label>
          </div>
          <div className="flex gap-2">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-[#f47f0e] hover:bg-[#e5641e]"
            >
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? "Saving..." : "Save"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

// Project Form
const ProjectForm: React.FC<{
  project?: Project;
  onSubmit: (data: Omit<Project, 'id'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}> = ({ project, onSubmit, onCancel, isLoading = false }) => {
  const [formData, setFormData] = useState<Omit<Project, 'id'>>({
    title: project?.title || '',
    client: project?.client || '',
    description: project?.description || '',
    duration: project?.duration || '',
    value: project?.value || '',
    category: project?.category || '',
    completion: project?.completion || '',
    isActive: project?.isActive ?? true,
  });

  const handleChange = (field: keyof Omit<Project, 'id'>, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{project ? "Edit Project" : "Add New Project"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Project Title</Label>
              <Input
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Project name"
                required
              />
            </div>
            <div>
              <Label>Client</Label>
              <Input
                value={formData.client}
                onChange={(e) => handleChange('client', e.target.value)}
                placeholder="Client name"
                required
              />
            </div>
            <div>
              <Label>Duration</Label>
              <Input
                value={formData.duration}
                onChange={(e) => handleChange('duration', e.target.value)}
                placeholder="e.g. 12 months"
                required
              />
            </div>
            <div>
              <Label>Value</Label>
              <Input
                value={formData.value}
                onChange={(e) => handleChange('value', e.target.value)}
                placeholder="e.g. R 5,000,000"
                required
              />
            </div>
            <div>
              <Label>Category</Label>
              <Input
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                placeholder="e.g. Infrastructure"
                required
              />
            </div>
            <div>
              <Label>Completion Status</Label>
              <Input
                value={formData.completion}
                onChange={(e) => handleChange('completion', e.target.value)}
                placeholder="e.g. Completed, In Progress"
                required
              />
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Project description..."
              rows={4}
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              checked={formData.isActive}
              onCheckedChange={(checked) => handleChange('isActive', checked)}
            />
            <Label>Display this project</Label>
          </div>
          <div className="flex gap-2">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-[#f47f0e] hover:bg-[#e5641e]"
            >
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? "Saving..." : "Save"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

// CSI Form
const CsiForm: React.FC<{
  initiative?: CsiInitiative;
  onSubmit: (data: Omit<CsiInitiative, 'id'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}> = ({ initiative, onSubmit, onCancel, isLoading = false }) => {
  const [formData, setFormData] = useState<Omit<CsiInitiative, 'id'>>({
    title: initiative?.title || '',
    description: initiative?.description || '',
    category: initiative?.category || '',
    imageUrl: initiative?.imageUrl || '',
    isActive: initiative?.isActive ?? true,
  });

  const handleChange = (field: keyof Omit<CsiInitiative, 'id'>, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{initiative ? "Edit CSI Initiative" : "Add New Initiative"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Initiative Title</Label>
              <Input
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Initiative name"
                required
              />
            </div>
            <div>
              <Label>Category</Label>
              <Input
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                placeholder="e.g. Education, Community"
                required
              />
            </div>
          </div>
          <div>
            <Label>Image URL</Label>
            <Input
              value={formData.imageUrl}
              onChange={(e) => handleChange('imageUrl', e.target.value)}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Initiative description..."
              rows={4}
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              checked={formData.isActive}
              onCheckedChange={(checked) => handleChange('isActive', checked)}
            />
            <Label>Publish this initiative</Label>
          </div>
          <div className="flex gap-2">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-[#f47f0e] hover:bg-[#e5641e]"
            >
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? "Saving..." : "Save"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

// Main CMS Component
const CMSAdmin: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [editingVacancy, setEditingVacancy] = useState<Vacancy | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingInitiative, setEditingInitiative] = useState<CsiInitiative | null>(null);
  const [showVacancyForm, setShowVacancyForm] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showInitiativeForm, setShowInitiativeForm] = useState(false);
  const { toast } = useToast();

  // Check authentication
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/admin/session', { credentials: 'include' });
        const data = await response.json();
        setIsAuthenticated(data.authenticated);
      } catch (error) {
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  // Data queries
  const { data: vacancies } = useQuery<Vacancy[]>({
    queryKey: ['/api/admin/vacancies'],
    enabled: isAuthenticated
  });

  const { data: projects } = useQuery<Project[]>({
    queryKey: ['/api/admin/projects'],
    enabled: isAuthenticated
  });

  const { data: csiInitiatives } = useQuery<CsiInitiative[]>({
    queryKey: ['/api/admin/csi'],
    enabled: isAuthenticated
  });

  // Vacancy mutations
  const createVacancyMutation = useMutation({
    mutationFn: async (data: Omit<Vacancy, 'id'>) => {
      const response = await fetch('/api/admin/vacancies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to create vacancy');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/vacancies'] });
      toast({ title: "Vacancy created successfully" });
      setShowVacancyForm(false);
    },
    onError: () => {
      toast({ title: "Failed to create vacancy", variant: "destructive" });
    }
  });

  const updateVacancyMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Omit<Vacancy, 'id'> }) => {
      const response = await fetch(`/api/admin/vacancies/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to update vacancy');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/vacancies'] });
      toast({ title: "Vacancy updated successfully" });
      setEditingVacancy(null);
    },
    onError: () => {
      toast({ title: "Failed to update vacancy", variant: "destructive" });
    }
  });

  const deleteVacancyMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/admin/vacancies/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to delete vacancy');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/vacancies'] });
      toast({ title: "Vacancy deleted successfully" });
    },
    onError: () => {
      toast({ title: "Failed to delete vacancy", variant: "destructive" });
    }
  });

  // Project mutations
  const createProjectMutation = useMutation({
    mutationFn: async (data: Omit<Project, 'id'>) => {
      const response = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to create project');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/projects'] });
      toast({ title: "Project created successfully" });
      setShowProjectForm(false);
    },
    onError: () => {
      toast({ title: "Failed to create project", variant: "destructive" });
    }
  });

  const updateProjectMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Omit<Project, 'id'> }) => {
      const response = await fetch(`/api/admin/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to update project');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/projects'] });
      toast({ title: "Project updated successfully" });
      setEditingProject(null);
    },
    onError: () => {
      toast({ title: "Failed to update project", variant: "destructive" });
    }
  });

  const deleteProjectMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to delete project');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/projects'] });
      toast({ title: "Project deleted successfully" });
    },
    onError: () => {
      toast({ title: "Failed to delete project", variant: "destructive" });
    }
  });

  // CSI mutations
  const createInitiativeMutation = useMutation({
    mutationFn: async (data: Omit<CsiInitiative, 'id'>) => {
      const response = await fetch('/api/admin/csi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to create initiative');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/csi'] });
      toast({ title: "Initiative created successfully" });
      setShowInitiativeForm(false);
    },
    onError: () => {
      toast({ title: "Failed to create initiative", variant: "destructive" });
    }
  });

  const updateInitiativeMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Omit<CsiInitiative, 'id'> }) => {
      const response = await fetch(`/api/admin/csi/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to update initiative');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/csi'] });
      toast({ title: "Initiative updated successfully" });
      setEditingInitiative(null);
    },
    onError: () => {
      toast({ title: "Failed to update initiative", variant: "destructive" });
    }
  });

  const deleteInitiativeMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/admin/csi/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to delete initiative');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/csi'] });
      toast({ title: "Initiative deleted successfully" });
    },
    onError: () => {
      toast({ title: "Failed to delete initiative", variant: "destructive" });
    }
  });

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include'
      });
      setIsAuthenticated(false);
      toast({ title: "Logged out successfully" });
    } catch (error) {
      toast({ title: "Logout failed", variant: "destructive" });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-t-[#f47f0e] border-r-[#f47f0e] border-b-transparent border-l-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <>
      <Helmet>
        <title>CMS - SKS Business Solutions</title>
      </Helmet>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <h1 className="text-2xl font-bold text-[#f47f0e]">SKS Content Management</h1>
              <Button 
                variant="outline" 
                onClick={handleLogout}
                className="text-red-600 border-red-600 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="vacancies" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="vacancies" className="flex items-center space-x-2">
                <Briefcase className="h-4 w-4" />
                <span>Careers</span>
              </TabsTrigger>
              <TabsTrigger value="projects" className="flex items-center space-x-2">
                <Camera className="h-4 w-4" />
                <span>Projects</span>
              </TabsTrigger>
              <TabsTrigger value="csi" className="flex items-center space-x-2">
                <Heart className="h-4 w-4" />
                <span>CSI</span>
              </TabsTrigger>
            </TabsList>

            {/* Vacancies Tab */}
            <TabsContent value="vacancies" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Manage Careers</h2>
                <Button 
                  onClick={() => setShowVacancyForm(true)}
                  className="bg-[#f47f0e] hover:bg-[#e5641e]"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Vacancy
                </Button>
              </div>

              {(showVacancyForm || editingVacancy) && (
                <VacancyForm
                  vacancy={editingVacancy || undefined}
                  onSubmit={(data) => {
                    if (editingVacancy) {
                      updateVacancyMutation.mutate({ id: editingVacancy.id!, data });
                    } else {
                      createVacancyMutation.mutate(data);
                    }
                  }}
                  onCancel={() => {
                    setShowVacancyForm(false);
                    setEditingVacancy(null);
                  }}
                  isLoading={createVacancyMutation.isPending || updateVacancyMutation.isPending}
                />
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Job Vacancies</CardTitle>
                  <CardDescription>Manage career opportunities</CardDescription>
                </CardHeader>
                <CardContent>
                  {!vacancies || vacancies.length === 0 ? (
                    <div className="text-center py-8">
                      <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No vacancies found</p>
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {vacancies.map((vacancy) => (
                          <TableRow key={vacancy.id}>
                            <TableCell className="font-medium">{vacancy.title}</TableCell>
                            <TableCell>{vacancy.location}</TableCell>
                            <TableCell>{vacancy.type}</TableCell>
                            <TableCell>
                              <Badge variant={vacancy.isActive ? "default" : "secondary"}>
                                {vacancy.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </TableCell>
                            <TableCell className="space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingVacancy(vacancy)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button size="sm" variant="outline" className="text-red-600">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Vacancy</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete "{vacancy.title}"?
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction 
                                      onClick={() => deleteVacancyMutation.mutate(vacancy.id!)}
                                      className="bg-red-600 hover:bg-red-700"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Projects Tab */}
            <TabsContent value="projects" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Manage Projects</h2>
                <Button 
                  onClick={() => setShowProjectForm(true)}
                  className="bg-[#f47f0e] hover:bg-[#e5641e]"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Project
                </Button>
              </div>

              {(showProjectForm || editingProject) && (
                <ProjectForm
                  project={editingProject || undefined}
                  onSubmit={(data) => {
                    if (editingProject) {
                      updateProjectMutation.mutate({ id: editingProject.id!, data });
                    } else {
                      createProjectMutation.mutate(data);
                    }
                  }}
                  onCancel={() => {
                    setShowProjectForm(false);
                    setEditingProject(null);
                  }}
                  isLoading={createProjectMutation.isPending || updateProjectMutation.isPending}
                />
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Project Portfolio</CardTitle>
                  <CardDescription>Manage project showcase</CardDescription>
                </CardHeader>
                <CardContent>
                  {!projects || projects.length === 0 ? (
                    <div className="text-center py-8">
                      <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No projects found</p>
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Client</TableHead>
                          <TableHead>Value</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {projects.map((project) => (
                          <TableRow key={project.id}>
                            <TableCell className="font-medium">{project.title}</TableCell>
                            <TableCell>{project.client}</TableCell>
                            <TableCell>{project.value}</TableCell>
                            <TableCell>
                              <Badge variant={project.isActive ? "default" : "secondary"}>
                                {project.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </TableCell>
                            <TableCell className="space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingProject(project)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button size="sm" variant="outline" className="text-red-600">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Project</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete "{project.title}"?
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction 
                                      onClick={() => deleteProjectMutation.mutate(project.id!)}
                                      className="bg-red-600 hover:bg-red-700"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* CSI Tab */}
            <TabsContent value="csi" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Manage CSI Initiatives</h2>
                <Button 
                  onClick={() => setShowInitiativeForm(true)}
                  className="bg-[#f47f0e] hover:bg-[#e5641e]"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Initiative
                </Button>
              </div>

              {(showInitiativeForm || editingInitiative) && (
                <CsiForm
                  initiative={editingInitiative || undefined}
                  onSubmit={(data) => {
                    if (editingInitiative) {
                      updateInitiativeMutation.mutate({ id: editingInitiative.id!, data });
                    } else {
                      createInitiativeMutation.mutate(data);
                    }
                  }}
                  onCancel={() => {
                    setShowInitiativeForm(false);
                    setEditingInitiative(null);
                  }}
                  isLoading={createInitiativeMutation.isPending || updateInitiativeMutation.isPending}
                />
              )}

              <Card>
                <CardHeader>
                  <CardTitle>CSI Initiatives</CardTitle>
                  <CardDescription>Manage community investment programs</CardDescription>
                </CardHeader>
                <CardContent>
                  {!csiInitiatives || csiInitiatives.length === 0 ? (
                    <div className="text-center py-8">
                      <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No CSI initiatives found</p>
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {csiInitiatives.map((initiative) => (
                          <TableRow key={initiative.id}>
                            <TableCell className="font-medium">{initiative.title}</TableCell>
                            <TableCell>{initiative.category}</TableCell>
                            <TableCell>
                              <Badge variant={initiative.isActive ? "default" : "secondary"}>
                                {initiative.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </TableCell>
                            <TableCell className="space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingInitiative(initiative)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button size="sm" variant="outline" className="text-red-600">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Initiative</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete "{initiative.title}"?
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction 
                                      onClick={() => deleteInitiativeMutation.mutate(initiative.id!)}
                                      className="bg-red-600 hover:bg-red-700"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default CMSAdmin;