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
  Eye, 
  EyeOff, 
  Users, 
  Briefcase, 
  Camera, 
  Heart,
  BarChart3,
  Settings,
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
  createdAt?: string;
}

interface GalleryImage {
  id?: number;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  isActive: boolean;
  createdAt?: string;
}

interface CsiInitiative {
  id?: number;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  isActive: boolean;
  createdAt?: string;
}

interface AdminUser {
  id: number;
  username: string;
  isAdmin: boolean;
}

// Admin Login Component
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
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-[#F37022]">SKS Admin Panel</CardTitle>
          <CardDescription>Sign in to manage your website content</CardDescription>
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
                placeholder="Enter your username"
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
                placeholder="Enter your password"
                required
              />
            </div>
            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-[#F37022] hover:bg-[#e5641e]"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

// Dashboard Stats Component
const DashboardStats: React.FC = () => {
  const { data: vacancies } = useQuery<Vacancy[]>({ queryKey: ['/api/admin/vacancies'] });
  const { data: galleryImages } = useQuery<GalleryImage[]>({ queryKey: ['/api/admin/gallery'] });
  const { data: csiInitiatives } = useQuery<CsiInitiative[]>({ queryKey: ['/api/admin/csi'] });

  const stats = [
    {
      title: "Total Vacancies",
      value: vacancies?.length || 0,
      active: vacancies?.filter(v => v.isActive).length || 0,
      icon: Briefcase,
      color: "text-blue-600"
    },
    {
      title: "Gallery Images",
      value: galleryImages?.length || 0,
      active: galleryImages?.filter(g => g.isActive).length || 0,
      icon: Camera,
      color: "text-green-600"
    },
    {
      title: "CSI Initiatives",
      value: csiInitiatives?.length || 0,
      active: csiInitiatives?.filter(c => c.isActive).length || 0,
      icon: Heart,
      color: "text-purple-600"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.active} active</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// Vacancy Form Component
const VacancyForm: React.FC<{
  vacancy?: Vacancy;
  onSubmit: (data: Omit<Vacancy, 'id'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}> = ({ vacancy, onSubmit, onCancel, isLoading = false }) => {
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
    <Card>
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
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? "Saving..." : "Save Vacancy"}
            </Button>
            <Button 
              type="button" 
              variant="outline"
              onClick={onCancel}
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

// Gallery Form Component
const GalleryForm: React.FC<{
  image?: GalleryImage;
  onSubmit: (data: Omit<GalleryImage, 'id'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}> = ({ image, onSubmit, onCancel, isLoading = false }) => {
  const [title, setTitle] = useState(image?.title || '');
  const [description, setDescription] = useState(image?.description || '');
  const [imageUrl, setImageUrl] = useState(image?.imageUrl || '');
  const [category, setCategory] = useState(image?.category || '');
  const [isActive, setIsActive] = useState(image?.isActive ?? true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title,
      description,
      imageUrl,
      category,
      isActive,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{image ? "Edit Gallery Image" : "Add New Image"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Image Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Construction Project"
                required
              />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Construction, Maintenance"
                required
              />
            </div>
          </div>
          <div>
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe this image..."
              rows={3}
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="active"
              checked={isActive}
              onCheckedChange={setIsActive}
            />
            <Label htmlFor="active">Make this image visible in gallery</Label>
          </div>
          <div className="flex gap-2">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-[#F37022] hover:bg-[#e5641e]"
            >
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? "Saving..." : "Save Image"}
            </Button>
            <Button 
              type="button" 
              variant="outline"
              onClick={onCancel}
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

// CSI Form Component
const CsiForm: React.FC<{
  initiative?: CsiInitiative;
  onSubmit: (data: Omit<CsiInitiative, 'id'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}> = ({ initiative, onSubmit, onCancel, isLoading = false }) => {
  const [title, setTitle] = useState(initiative?.title || '');
  const [description, setDescription] = useState(initiative?.description || '');
  const [imageUrl, setImageUrl] = useState(initiative?.imageUrl || '');
  const [category, setCategory] = useState(initiative?.category || '');
  const [isActive, setIsActive] = useState(initiative?.isActive ?? true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title,
      description,
      imageUrl,
      category,
      isActive,
    });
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
              <Label htmlFor="title">Initiative Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Education Support Program"
                required
              />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Education, Community"
                required
              />
            </div>
          </div>
          <div>
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe this CSI initiative..."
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
            <Label htmlFor="active">Make this initiative visible on website</Label>
          </div>
          <div className="flex gap-2">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-[#F37022] hover:bg-[#e5641e]"
            >
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? "Saving..." : "Save Initiative"}
            </Button>
            <Button 
              type="button" 
              variant="outline"
              onClick={onCancel}
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

// Main Admin Component
const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [editingVacancy, setEditingVacancy] = useState<Vacancy | null>(null);
  const [editingImage, setEditingImage] = useState<GalleryImage | null>(null);
  const [editingInitiative, setEditingInitiative] = useState<CsiInitiative | null>(null);
  const [showVacancyForm, setShowVacancyForm] = useState(false);
  const [showImageForm, setShowImageForm] = useState(false);
  const [showInitiativeForm, setShowInitiativeForm] = useState(false);
  const { toast } = useToast();

  // Check authentication status
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/admin/session', {
          credentials: 'include'
        });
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
  const { data: vacancies, isLoading: vacanciesLoading } = useQuery<Vacancy[]>({
    queryKey: ['/api/admin/vacancies'],
    enabled: isAuthenticated
  });

  const { data: galleryImages, isLoading: galleryLoading } = useQuery<GalleryImage[]>({
    queryKey: ['/api/admin/gallery'],
    enabled: isAuthenticated
  });

  const { data: csiInitiatives, isLoading: csiLoading } = useQuery<CsiInitiative[]>({
    queryKey: ['/api/admin/csi'],
    enabled: isAuthenticated
  });

  // Mutations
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
      toast({ title: "Success", description: "Vacancy created successfully" });
      setShowVacancyForm(false);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create vacancy", variant: "destructive" });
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
      toast({ title: "Success", description: "Vacancy updated successfully" });
      setEditingVacancy(null);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update vacancy", variant: "destructive" });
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
      toast({ title: "Success", description: "Vacancy deleted successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete vacancy", variant: "destructive" });
    }
  });

  const createImageMutation = useMutation({
    mutationFn: async (data: Omit<GalleryImage, 'id'>) => {
      const response = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to create image');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/gallery'] });
      toast({ title: "Success", description: "Image added successfully" });
      setShowImageForm(false);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add image", variant: "destructive" });
    }
  });

  const updateImageMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Omit<GalleryImage, 'id'> }) => {
      const response = await fetch(`/api/admin/gallery/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to update image');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/gallery'] });
      toast({ title: "Success", description: "Image updated successfully" });
      setEditingImage(null);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update image", variant: "destructive" });
    }
  });

  const deleteImageMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/admin/gallery/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to delete image');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/gallery'] });
      toast({ title: "Success", description: "Image deleted successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete image", variant: "destructive" });
    }
  });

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
      toast({ title: "Success", description: "Initiative created successfully" });
      setShowInitiativeForm(false);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create initiative", variant: "destructive" });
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
      toast({ title: "Success", description: "Initiative updated successfully" });
      setEditingInitiative(null);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update initiative", variant: "destructive" });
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
      toast({ title: "Success", description: "Initiative deleted successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete initiative", variant: "destructive" });
    }
  });

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include'
      });
      setIsAuthenticated(false);
      toast({ title: "Success", description: "Logged out successfully" });
    } catch (error) {
      toast({ title: "Error", description: "Logout failed", variant: "destructive" });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-t-[#F37022] border-r-[#F37022] border-b-transparent border-l-transparent rounded-full animate-spin"></div>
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
        <title>Admin Dashboard - SKS Business Solutions</title>
      </Helmet>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-4">
                <h1 className="text-2xl font-bold text-[#F37022]">SKS Admin Panel</h1>
                <Badge variant="outline" className="text-green-600 border-green-600">
                  Online
                </Badge>
              </div>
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
          <DashboardStats />

          <Tabs defaultValue="vacancies" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="vacancies" className="flex items-center space-x-2">
                <Briefcase className="h-4 w-4" />
                <span>Vacancies</span>
              </TabsTrigger>
              <TabsTrigger value="gallery" className="flex items-center space-x-2">
                <Camera className="h-4 w-4" />
                <span>Gallery</span>
              </TabsTrigger>
              <TabsTrigger value="csi" className="flex items-center space-x-2">
                <Heart className="h-4 w-4" />
                <span>CSI</span>
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex items-center space-x-2">
                <BarChart3 className="h-4 w-4" />
                <span>Analytics</span>
              </TabsTrigger>
            </TabsList>

            {/* Vacancies Tab */}
            <TabsContent value="vacancies" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Manage Vacancies</h2>
                <Button 
                  onClick={() => setShowVacancyForm(true)}
                  className="bg-[#F37022] hover:bg-[#e5641e]"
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
                  <CardTitle>Current Vacancies</CardTitle>
                  <CardDescription>
                    Manage job postings displayed on your website
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {vacanciesLoading ? (
                    <div className="text-center py-8">
                      <div className="inline-block w-6 h-6 border-4 border-t-[#F37022] border-r-[#F37022] border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                      <p className="mt-2 text-gray-600">Loading vacancies...</p>
                    </div>
                  ) : !vacancies || vacancies.length === 0 ? (
                    <div className="text-center py-8">
                      <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No vacancies found. Create your first job posting!</p>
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
                                      Are you sure you want to delete "{vacancy.title}"? This action cannot be undone.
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

            {/* Gallery Tab */}
            <TabsContent value="gallery" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Manage Gallery</h2>
                <Button 
                  onClick={() => setShowImageForm(true)}
                  className="bg-[#F37022] hover:bg-[#e5641e]"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Image
                </Button>
              </div>

              {(showImageForm || editingImage) && (
                <GalleryForm
                  image={editingImage || undefined}
                  onSubmit={(data) => {
                    if (editingImage) {
                      updateImageMutation.mutate({ id: editingImage.id!, data });
                    } else {
                      createImageMutation.mutate(data);
                    }
                  }}
                  onCancel={() => {
                    setShowImageForm(false);
                    setEditingImage(null);
                  }}
                  isLoading={createImageMutation.isPending || updateImageMutation.isPending}
                />
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Gallery Images</CardTitle>
                  <CardDescription>
                    Manage project images displayed in your gallery
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {galleryLoading ? (
                    <div className="text-center py-8">
                      <div className="inline-block w-6 h-6 border-4 border-t-[#F37022] border-r-[#F37022] border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                      <p className="mt-2 text-gray-600">Loading gallery...</p>
                    </div>
                  ) : !galleryImages || galleryImages.length === 0 ? (
                    <div className="text-center py-8">
                      <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No gallery images found. Add your first project image!</p>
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
                        {galleryImages.map((image) => (
                          <TableRow key={image.id}>
                            <TableCell className="font-medium">{image.title}</TableCell>
                            <TableCell>{image.category}</TableCell>
                            <TableCell>
                              <Badge variant={image.isActive ? "default" : "secondary"}>
                                {image.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </TableCell>
                            <TableCell className="space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingImage(image)}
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
                                    <AlertDialogTitle>Delete Image</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete "{image.title}"? This action cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction 
                                      onClick={() => deleteImageMutation.mutate(image.id!)}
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
                  className="bg-[#F37022] hover:bg-[#e5641e]"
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
                  <CardDescription>
                    Manage Corporate Social Investment initiatives
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {csiLoading ? (
                    <div className="text-center py-8">
                      <div className="inline-block w-6 h-6 border-4 border-t-[#F37022] border-r-[#F37022] border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                      <p className="mt-2 text-gray-600">Loading initiatives...</p>
                    </div>
                  ) : !csiInitiatives || csiInitiatives.length === 0 ? (
                    <div className="text-center py-8">
                      <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No CSI initiatives found. Add your first initiative!</p>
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
                                      Are you sure you want to delete "{initiative.title}"? This action cannot be undone.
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

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Website Analytics</CardTitle>
                  <CardDescription>
                    Overview of your website performance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">Analytics Dashboard</p>
                    <p className="text-sm text-gray-500">
                      Track website visitors, vacancy applications, and content performance.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;