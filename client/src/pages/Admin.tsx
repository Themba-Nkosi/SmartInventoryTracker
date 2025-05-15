import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from '@/hooks/use-toast';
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
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F37022] mx-auto mb-4"></div>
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
                className="w-full bg-[#F37022] hover:bg-[#F37022]/90"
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

// Placeholder components for each management section
// These will be expanded in future updates

const VacanciesManagement: React.FC = () => {
  return (
    <div className="text-center py-20">
      <p className="text-gray-500">Vacancies management coming soon</p>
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
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#F37022] mx-auto mb-4"></div>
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