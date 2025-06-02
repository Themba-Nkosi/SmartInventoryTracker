import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { z } from "zod";
import { sessionMiddleware } from "./sessionConfig";
import adminRoutes from "./adminRoutes";
import publicApiRoutes from "./publicApiRoutes";
import notionRoutes from "./notionRoutes";
import vacancyRoutes from "./vacancyRoutes";
import path from "path";
import { findDatabaseByTitle, getProjects, getVacancies } from "./notion";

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
  app.use('/api/notion', notionRoutes);
  app.use('/api/vacancies', vacancyRoutes);
  
  // Run Notion setup - this route is used to initialize the CMS
  app.get('/api/setup-notion', async (req: Request, res: Response) => {
    try {
      // Import and run the setup script
      const setupModule = await import('./setup-notion');
      res.json({ message: 'Notion setup initiated' });
    } catch (error) {
      console.error('Error running Notion setup:', error);
      res.status(500).json({ error: 'Failed to run Notion setup' });
    }
  });
  
  // Public CMS routes that override the database ones when Notion is available
  
  // Projects from Notion
  app.get('/api/cms/projects', async (req: Request, res: Response) => {
    try {
      const projectsDb = await findDatabaseByTitle('Projects');
      if (!projectsDb) {
        // Fall back to database if Notion DB not found
        return res.redirect('/api/public/projects');
      }
      
      const projects = await getProjects(projectsDb.id);
      return res.json(projects);
    } catch (error) {
      console.error('Error fetching projects from Notion:', error);
      // Try the database route instead
      return res.redirect('/api/public/projects');
    }
  });

  // Vacancies from Notion
  app.get('/api/cms/vacancies', async (req: Request, res: Response) => {
    try {
      const vacanciesDb = await findDatabaseByTitle('Vacancies');
      if (!vacanciesDb) {
        // Fall back to database if Notion DB not found
        return res.redirect('/api/public/vacancies');
      }
      
      const vacancies = await getVacancies(vacanciesDb.id);
      return res.json(vacancies);
    } catch (error) {
      console.error('Error fetching vacancies from Notion:', error);
      // Try the database route instead
      return res.redirect('/api/public/vacancies');
    }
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
