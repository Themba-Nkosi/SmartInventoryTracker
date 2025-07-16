import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { z } from "zod";
import { sessionMiddleware } from "./sessionConfig";
import adminRoutes from "./adminRoutes";
import publicApiRoutes from "./publicApiRoutes";
import vacancyRoutes from "./vacancyRoutes";

export async function registerRoutes(app: Express): Promise<Server> {
  // CORS configuration to allow credentials
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Cache-Control');
    
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
    } else {
      next();
    }
  });

  // Session middleware
  app.use(sessionMiddleware);
  
  // Register API routes
  app.use('/api/admin', adminRoutes);
  app.use('/api/public', publicApiRoutes);
  app.use('/api/vacancies', vacancyRoutes);
  
  // CMS routes - redirect to public API for simplicity
  app.get('/api/cms/projects', async (req: Request, res: Response) => {
    return res.redirect('/api/public/projects');
  });

  app.get('/api/cms/vacancies', async (req: Request, res: Response) => {
    return res.redirect('/api/public/vacancies');
  });
  
  // Contact form submission route
  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      // Validate the request body using zod schema
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      
      // Store the submission in database
      const submission = await storage.createContactSubmission(validatedData);
      
      // In a real application, you might want to send an email notification
      // For now, we'll just simulate that
      console.log('Contact submission received:', submission);
      
      return res.status(200).json({ 
        success: true, 
        message: 'Contact form submitted successfully',
        data: submission
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: 'Validation error', 
          errors: error.errors 
        });
      }
      
      return res.status(500).json({ 
        success: false, 
        message: 'An error occurred while processing your request' 
      });
    }
  });

  // Admin panel route - serve the admin panel for any routes starting with /admin
  app.get('/admin/*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });

  const httpServer = createServer(app);

  return httpServer;
}
