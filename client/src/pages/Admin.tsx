import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { useLocation, useRoute, Link } from 'wouter';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// Types
interface AdminUser {
  id: number;
  username: string;
  isAdmin: boolean;
}

// Login form schema
const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required")
});

type LoginFormValues = z.infer<typeof loginSchema>;

const AdminPanel: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('vacancies');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [location, setLocation] = useLocation();
  const [, params] = useRoute('/admin/:section');

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: ''
    }
  });

  // Handle tab selection from URL
  useEffect(() => {
    if (params && params.section) {
      setSelectedTab(params.section);
    }
  }, [params]);

  // Check if user is logged in
  const { isLoading: isCheckingSession } = useQuery({
    queryKey: ['/api/admin/session'],
    queryFn: async () => {
      const response = await fetch('/api/admin/session', {
        credentials: 'include'
      });
      if (!response.ok) {
        throw new Error('Failed to check session');
      }
      return response.json();
    },
    onSuccess: (data: any) => {
      if (data.authenticated) {
        setIsLoggedIn(true);
        setUser(data.user);
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
    }
  });

  // Login mutation
  const { mutate: login, isPending: isLoggingIn } = useMutation({
    mutationFn: async (data: LoginFormValues) => {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to log in');
      }
      
      return response.json();
    },
    onSuccess: (data: any) => {
      setIsLoggedIn(true);
      setUser(data.user);
      toast({
        title: 'Success',
        description: 'You have been logged in successfully.',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to log in. Please check your credentials.',
        variant: 'destructive',
      });
    },
  });

  // Logout mutation
  const { mutate: logout, isPending: isLoggingOut } = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include'
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to log out');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setIsLoggedIn(false);
      setUser(null);
      queryClient.invalidateQueries();
      toast({
        title: 'Success',
        description: 'You have been logged out successfully.',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to log out.',
        variant: 'destructive',
      });
    },
  });

  const handleTabChange = (value: string) => {
    setSelectedTab(value);
    setLocation(`/admin/${value}`);
  };

  const onLoginSubmit = (data: LoginFormValues) => {
    login(data);
  };

  // Loading state
  if (isCheckingSession) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#f47f0e] mx-auto mb-4"></div>
          <p className="text-gray-600">Checking session...</p>
        </div>
      </div>
    );
  }

  // Login form
  if (!isLoggedIn) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <Helmet>
          <title>Admin Login | SKS Business Solutions</title>
        </Helmet>
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">Admin Login</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access the admin panel
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onLoginSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="Enter your username"
                  {...register('username')}
                />
                {errors.username && (
                  <p className="text-sm text-red-500">{errors.username.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  {...register('password')}
                />
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password.message}</p>
                )}
              </div>
              <Button 
                type="submit" 
                className="w-full bg-[#f47f0e] hover:bg-[#f47f0e]/90"
                disabled={isLoggingIn}
              >
                {isLoggingIn ? 'Logging in...' : 'Login'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Link href="/">
              <Button variant="link">Back to Website</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    );
  }

  // Admin panel
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Admin Panel | SKS Business Solutions</title>
      </Helmet>
      
      <header className="bg-[#303030] text-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">SKS Admin Panel</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm">
                Logged in as: <span className="font-medium">{user?.username}</span>
              </span>
              <Button
                variant="outline"
                size="sm"
                className="border-white text-white hover:bg-white hover:text-[#303030]"
                onClick={() => logout()}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </Button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue={selectedTab} onValueChange={handleTabChange}>
          <div className="flex justify-center mb-8">
            <TabsList className="bg-white">
              <TabsTrigger value="vacancies">Vacancies</TabsTrigger>
              <TabsTrigger value="gallery">Gallery</TabsTrigger>
              <TabsTrigger value="csi">CSI Initiatives</TabsTrigger>
              <TabsTrigger value="messages">Messages</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="vacancies">
            <Card>
              <CardHeader>
                <CardTitle>Manage Vacancies</CardTitle>
                <CardDescription>
                  Add, edit, or remove job vacancies from your website.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <VacanciesManagement />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="gallery">
            <Card>
              <CardHeader>
                <CardTitle>Manage Gallery</CardTitle>
                <CardDescription>
                  Add, edit, or remove images from your project gallery.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <GalleryManagement />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="csi">
            <Card>
              <CardHeader>
                <CardTitle>Manage CSI Initiatives</CardTitle>
                <CardDescription>
                  Add, edit, or remove Corporate Social Investment initiatives.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CSIManagement />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="messages">
            <Card>
              <CardHeader>
                <CardTitle>Contact Messages</CardTitle>
                <CardDescription>
                  View and manage contact form submissions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <MessagesManagement />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

// Vacancy form schema
const vacancyFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  location: z.string().min(1, "Location is required"),
  type: z.string().min(1, "Type is required"),
  salary: z.string().min(1, "Salary is required"),
  requirements: z.string().min(1, "Requirements are required"),
  isActive: z.boolean().default(true),
});

type VacancyFormData = z.infer<typeof vacancyFormSchema>;

// Vacancy Form Component
const VacancyForm: React.FC<{
  vacancy?: any;
  onSubmit: (data: VacancyFormData) => void;
  onCancel: () => void;
  isLoading: boolean;
}> = ({ vacancy, onSubmit, onCancel, isLoading }) => {
  const form = useForm<VacancyFormData>({
    resolver: zodResolver(vacancyFormSchema),
    defaultValues: {
      title: vacancy?.title || "",
      description: vacancy?.description || "",
      location: vacancy?.location || "",
      type: vacancy?.type || "",
      salary: vacancy?.salary || "",
      requirements: vacancy?.requirements || "",
      isActive: vacancy?.isActive ?? true,
    },
  });

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{vacancy ? "Edit Vacancy" : "Add New Vacancy"}</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Site Manager" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Johannesburg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Employment Type</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Full-time, Contract" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="salary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Salary</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. R25,000 - R35,000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job Description</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe the role and responsibilities..."
                      rows={4}
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="requirements"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Requirements</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="List qualifications, experience, and skills required..."
                      rows={4}
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="isActive"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Active Status</FormLabel>
                    <div className="text-sm text-muted-foreground">
                      Make this vacancy visible on the website
                    </div>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <div className="flex gap-2">
              <Button 
                type="submit" 
                disabled={isLoading}
                className="bg-[#f47f0e] hover:bg-[#e5641e]"
              >
                {isLoading ? "Saving..." : vacancy ? "Update Vacancy" : "Add Vacancy"}
              </Button>
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

const VacanciesManagement: React.FC = () => {
  const [isAddingVacancy, setIsAddingVacancy] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState<any>(null);
  const { toast } = useToast();

  // Query to fetch vacancies
  const { data: vacancies, isLoading, refetch } = useQuery({
    queryKey: ['/api/admin/vacancies'],
  });

  // Mutation to add vacancy
  const addVacancyMutation = useMutation({
    mutationFn: async (data: VacancyFormData) => {
      const response = await fetch('/api/admin/vacancies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to add vacancy');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Success", description: "Vacancy added successfully" });
      setIsAddingVacancy(false);
      refetch();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add vacancy", variant: "destructive" });
    },
  });

  // Mutation to update vacancy
  const updateVacancyMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: VacancyFormData }) => {
      const response = await fetch(`/api/admin/vacancies/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to update vacancy');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Success", description: "Vacancy updated successfully" });
      setEditingVacancy(null);
      refetch();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update vacancy", variant: "destructive" });
    },
  });

  // Mutation to delete vacancy
  const deleteVacancyMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/admin/vacancies/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete vacancy');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Success", description: "Vacancy deleted successfully" });
      refetch();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete vacancy", variant: "destructive" });
    },
  });

  if (isLoading) {
    return (
      <div className="text-center py-10">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#f47f0e] mx-auto mb-4"></div>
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
          className="bg-[#f47f0e] hover:bg-[#e5641e]"
        >
          Add New Vacancy
        </Button>
      </div>

      {(isAddingVacancy || editingVacancy) && (
        <VacancyForm
          vacancy={editingVacancy}
          onSubmit={(data) => {
            if (editingVacancy) {
              updateVacancyMutation.mutate({ id: editingVacancy.id, data });
            } else {
              addVacancyMutation.mutate(data);
            }
          }}
          onCancel={() => {
            setIsAddingVacancy(false);
            setEditingVacancy(null);
          }}
          isLoading={addVacancyMutation.isPending || updateVacancyMutation.isPending}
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
                    onClick={() => deleteVacancyMutation.mutate(vacancy.id)}
                    disabled={deleteVacancyMutation.isPending}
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

const GalleryManagement: React.FC = () => {
  return (
    <div className="text-center py-20">
      <p className="text-gray-500">Gallery management coming soon</p>
    </div>
  );
};

const CSIManagement: React.FC = () => {
  return (
    <div className="text-center py-20">
      <p className="text-gray-500">CSI initiatives management coming soon</p>
    </div>
  );
};

const MessagesManagement: React.FC = () => {
  // Query to fetch contact submissions
  const { data: messages, isLoading, error } = useQuery({
    queryKey: ['/api/admin/messages'],
    queryFn: async () => {
      return apiRequest('/api/admin/messages');
    }
  });

  if (isLoading) {
    return (
      <div className="text-center py-10">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#f47f0e] mx-auto mb-4"></div>
        <p className="text-gray-500">Loading messages...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-500">
        <p>Error loading messages.</p>
      </div>
    );
  }

  if (!messages || messages.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">No messages found.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Phone</th>
            <th className="px-4 py-2 text-left">Service</th>
            <th className="px-4 py-2 text-left">Date</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((message: any) => (
            <tr key={message.id} className="border-b">
              <td className="px-4 py-2">{message.name}</td>
              <td className="px-4 py-2">{message.email}</td>
              <td className="px-4 py-2">{message.phone}</td>
              <td className="px-4 py-2">{message.service}</td>
              <td className="px-4 py-2">{new Date(message.createdAt).toLocaleDateString()}</td>
              <td className="px-4 py-2">
                <Button variant="outline" size="sm">View</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPanel;