import { Router, Request, Response } from "express";
import { storage } from "./storage";
import { z } from "zod";
import fs from "fs";
import path from "path";
import { 
  insertVacancySchema, 
  insertGalleryImageSchema, 
  insertCsiInitiativeSchema 
} from "@shared/schema";

const router = Router();

// Middleware to check if user is authenticated as admin
const isAdmin = (req: Request, res: Response, next: Function) => {
  console.log("Session check:", {
    hasSession: !!req.session,
    hasUser: !!req.session?.user,
    isAdmin: req.session?.user?.isAdmin,
    sessionId: req.sessionID,
    fullSession: req.session
  });
  
  if (!req.session || !req.session.user || !req.session.user.isAdmin) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
};

// Admin login
router.post("/login", async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required" });
    }
    
    const user = await storage.validateUserCredentials(username, password);
    
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    
    if (!user.isAdmin) {
      return res.status(403).json({ error: "Access denied. Administrative privileges required." });
    }
    
    // Set user in session
    req.session.user = {
      id: user.id,
      username: user.username,
      isAdmin: user.isAdmin
    };
    
    // Force session save
    req.session.save((err) => {
      if (err) {
        console.error("Session save error:", err);
        return res.status(500).json({ error: "Session save failed" });
      }
      
      res.json({ 
        success: true, 
        user: {
          id: user.id,
          username: user.username,
          isAdmin: user.isAdmin
        }
      });
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Server error occurred" });
  }
});

// Change password route
router.post("/change-password", isAdmin, async (req: Request, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "Current password and new password are required" });
    }
    
    const username = req.session?.user?.username;
    if (!username) {
      return res.status(401).json({ error: "No active session" });
    }
    
    // Verify current password
    const user = await storage.validateUserCredentials(username, currentPassword);
    if (!user) {
      return res.status(401).json({ error: "Current password is incorrect" });
    }
    
    // Update to new password
    const updatedUser = await storage.updateUserPassword(username, newPassword);
    if (!updatedUser) {
      return res.status(500).json({ error: "Failed to update password" });
    }
    
    res.json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({ error: "Server error occurred" });
  }
});

// Admin logout
router.post("/logout", (req: Request, res: Response) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: "Failed to logout" });
    }
    res.json({ success: true });
  });
});

// Check session
router.get("/session", (req: Request, res: Response) => {
  if (req.session && req.session.user) {
    return res.json({ 
      authenticated: true, 
      user: req.session.user 
    });
  }
  res.json({ authenticated: false });
});

// ===== VACANCY ROUTES =====
// Get all vacancies (admin can see inactive too)
router.get("/vacancies", isAdmin, async (req: Request, res: Response) => {
  try {
    const vacancies = await storage.getAllVacancies(false);
    res.json(vacancies);
  } catch (error) {
    console.error("Error fetching vacancies:", error);
    res.status(500).json({ error: "Failed to fetch vacancies" });
  }
});

// Get a single vacancy
router.get("/vacancies/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const vacancy = await storage.getVacancy(parseInt(req.params.id));
    if (!vacancy) {
      return res.status(404).json({ error: "Vacancy not found" });
    }
    res.json(vacancy);
  } catch (error) {
    console.error("Error fetching vacancy:", error);
    res.status(500).json({ error: "Failed to fetch vacancy" });
  }
});

// Create a new vacancy
router.post("/vacancies", isAdmin, async (req: Request, res: Response) => {
  try {
    // Transform CMS form data to match database schema
    const transformedData = {
      title: req.body.title,
      location: req.body.location,
      type: req.body.type,
      department: req.body.department || "General", // Default department
      salary: req.body.salary,
      experience: req.body.experience || "Not specified",
      description: req.body.description,
      responsibilities: typeof req.body.responsibilities === 'string' 
        ? req.body.responsibilities.split('\n').filter(item => item.trim())
        : req.body.responsibilities || [],
      requirements: typeof req.body.requirements === 'string'
        ? req.body.requirements.split('\n').filter(item => item.trim())
        : req.body.requirements || [],
      active: req.body.isActive !== undefined ? req.body.isActive : true
    };
    
    // Validate transformed data
    const vacancyData = insertVacancySchema.parse(transformedData);
    
    const vacancy = await storage.createVacancy(vacancyData);
    res.status(201).json(vacancy);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Error creating vacancy:", error);
    res.status(500).json({ error: "Failed to create vacancy" });
  }
});

// Update a vacancy
router.put("/vacancies/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    
    // Transform CMS form data to match database schema
    const transformedData = {
      title: req.body.title,
      location: req.body.location,
      type: req.body.type,
      department: req.body.department || "General",
      salary: req.body.salary,
      experience: req.body.experience || "Not specified",
      description: req.body.description,
      responsibilities: typeof req.body.responsibilities === 'string' 
        ? req.body.responsibilities.split('\n').filter(item => item.trim())
        : req.body.responsibilities || [],
      requirements: typeof req.body.requirements === 'string'
        ? req.body.requirements.split('\n').filter(item => item.trim())
        : req.body.requirements || [],
      active: req.body.isActive !== undefined ? req.body.isActive : true
    };
    
    const updatedVacancy = await storage.updateVacancy(id, transformedData);
    if (!updatedVacancy) {
      return res.status(404).json({ error: "Vacancy not found" });
    }
    
    res.json(updatedVacancy);
  } catch (error) {
    console.error("Error updating vacancy:", error);
    res.status(500).json({ error: "Failed to update vacancy" });
  }
});

// Delete a vacancy
router.delete("/vacancies/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const success = await storage.deleteVacancy(id);
    
    if (!success) {
      return res.status(404).json({ error: "Vacancy not found" });
    }
    
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting vacancy:", error);
    res.status(500).json({ error: "Failed to delete vacancy" });
  }
});

// ===== GALLERY ROUTES =====
// Get all gallery images (admin can see inactive too)
router.get("/gallery", isAdmin, async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string | undefined;
    const images = await storage.getAllGalleryImages(category, false);
    res.json(images);
  } catch (error) {
    console.error("Error fetching gallery images:", error);
    res.status(500).json({ error: "Failed to fetch gallery images" });
  }
});

// Get a single gallery image
router.get("/gallery/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const image = await storage.getGalleryImage(parseInt(req.params.id));
    if (!image) {
      return res.status(404).json({ error: "Gallery image not found" });
    }
    res.json(image);
  } catch (error) {
    console.error("Error fetching gallery image:", error);
    res.status(500).json({ error: "Failed to fetch gallery image" });
  }
});

// Create a new gallery image
router.post("/gallery", isAdmin, async (req: Request, res: Response) => {
  try {
    // Validate request body
    const imageData = insertGalleryImageSchema.parse(req.body);
    
    const image = await storage.createGalleryImage(imageData);
    res.status(201).json(image);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Error creating gallery image:", error);
    res.status(500).json({ error: "Failed to create gallery image" });
  }
});

// Update a gallery image
router.put("/gallery/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const imageData = req.body;
    
    const updatedImage = await storage.updateGalleryImage(id, imageData);
    if (!updatedImage) {
      return res.status(404).json({ error: "Gallery image not found" });
    }
    
    res.json(updatedImage);
  } catch (error) {
    console.error("Error updating gallery image:", error);
    res.status(500).json({ error: "Failed to update gallery image" });
  }
});

// Delete a gallery image
router.delete("/gallery/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const success = await storage.deleteGalleryImage(id);
    
    if (!success) {
      return res.status(404).json({ error: "Gallery image not found" });
    }
    
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting gallery image:", error);
    res.status(500).json({ error: "Failed to delete gallery image" });
  }
});

// ===== CSI ROUTES =====
// Get all CSI initiatives (admin can see inactive too)
router.get("/csi", isAdmin, async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string | undefined;
    const initiatives = await storage.getAllCsiInitiatives(category, false);
    res.json(initiatives);
  } catch (error) {
    console.error("Error fetching CSI initiatives:", error);
    res.status(500).json({ error: "Failed to fetch CSI initiatives" });
  }
});

// Get a single CSI initiative
router.get("/csi/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const initiative = await storage.getCsiInitiative(parseInt(req.params.id));
    if (!initiative) {
      return res.status(404).json({ error: "CSI initiative not found" });
    }
    res.json(initiative);
  } catch (error) {
    console.error("Error fetching CSI initiative:", error);
    res.status(500).json({ error: "Failed to fetch CSI initiative" });
  }
});

// Create a new CSI initiative
router.post("/csi", isAdmin, async (req: Request, res: Response) => {
  try {
    // Validate request body
    const initiativeData = insertCsiInitiativeSchema.parse(req.body);
    
    const initiative = await storage.createCsiInitiative(initiativeData);
    res.status(201).json(initiative);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Error creating CSI initiative:", error);
    res.status(500).json({ error: "Failed to create CSI initiative" });
  }
});

// Update a CSI initiative
router.put("/csi/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const initiativeData = req.body;
    
    const updatedInitiative = await storage.updateCsiInitiative(id, initiativeData);
    if (!updatedInitiative) {
      return res.status(404).json({ error: "CSI initiative not found" });
    }
    
    res.json(updatedInitiative);
  } catch (error) {
    console.error("Error updating CSI initiative:", error);
    res.status(500).json({ error: "Failed to update CSI initiative" });
  }
});

// Delete a CSI initiative
router.delete("/csi/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const success = await storage.deleteCsiInitiative(id);
    
    if (!success) {
      return res.status(404).json({ error: "CSI initiative not found" });
    }
    
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting CSI initiative:", error);
    res.status(500).json({ error: "Failed to delete CSI initiative" });
  }
});

// ===== PROJECT ROUTES =====
// Get all projects (admin can see inactive too)
router.get("/projects", isAdmin, async (req: Request, res: Response) => {
  try {
    // For now, read from the JSON file since we don't have project database storage yet
    const projectsPath = path.join(process.cwd(), 'data', 'projects.json');
    
    if (fs.existsSync(projectsPath)) {
      const projectsData = fs.readFileSync(projectsPath, 'utf8');
      const projects = JSON.parse(projectsData);
      res.json(projects);
    } else {
      res.json([]);
    }
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// Get a single project
router.get("/projects/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const projectsPath = path.join(process.cwd(), 'data', 'projects.json');
    
    if (fs.existsSync(projectsPath)) {
      const projectsData = fs.readFileSync(projectsPath, 'utf8');
      const projects = JSON.parse(projectsData);
      const project = projects.find((p: any) => p.id === parseInt(req.params.id));
      
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      
      res.json(project);
    } else {
      res.status(404).json({ error: "Project not found" });
    }
  } catch (error) {
    console.error("Error fetching project:", error);
    res.status(500).json({ error: "Failed to fetch project" });
  }
});

// Create a new project
router.post("/projects", isAdmin, async (req: Request, res: Response) => {
  try {
    const projectsPath = path.join(process.cwd(), 'data', 'projects.json');
    
    let projects = [];
    if (fs.existsSync(projectsPath)) {
      const projectsData = fs.readFileSync(projectsPath, 'utf8');
      projects = JSON.parse(projectsData);
    }
    
    // Create new project with auto-incrementing ID
    const newProject = {
      id: projects.length > 0 ? Math.max(...projects.map((p: any) => p.id)) + 1 : 1,
      ...req.body,
      images: ["PNG GREY.png"] // Default SKS logo
    };
    
    projects.push(newProject);
    
    // Ensure data directory exists
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    fs.writeFileSync(projectsPath, JSON.stringify(projects, null, 2));
    res.status(201).json(newProject);
  } catch (error) {
    console.error("Error creating project:", error);
    res.status(500).json({ error: "Failed to create project" });
  }
});

// Update a project
router.put("/projects/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const projectsPath = path.join(process.cwd(), 'data', 'projects.json');
    
    if (!fs.existsSync(projectsPath)) {
      return res.status(404).json({ error: "Project not found" });
    }
    
    const projectsData = fs.readFileSync(projectsPath, 'utf8');
    let projects = JSON.parse(projectsData);
    
    const projectIndex = projects.findIndex((p: any) => p.id === parseInt(req.params.id));
    if (projectIndex === -1) {
      return res.status(404).json({ error: "Project not found" });
    }
    
    // Update project while preserving ID and images
    const updatedProject = {
      ...projects[projectIndex],
      ...req.body,
      id: projects[projectIndex].id,
      images: projects[projectIndex].images
    };
    
    projects[projectIndex] = updatedProject;
    fs.writeFileSync(projectsPath, JSON.stringify(projects, null, 2));
    
    res.json(updatedProject);
  } catch (error) {
    console.error("Error updating project:", error);
    res.status(500).json({ error: "Failed to update project" });
  }
});

// Delete a project
router.delete("/projects/:id", isAdmin, async (req: Request, res: Response) => {
  try {
    const projectsPath = path.join(process.cwd(), 'data', 'projects.json');
    
    if (!fs.existsSync(projectsPath)) {
      return res.status(404).json({ error: "Project not found" });
    }
    
    const projectsData = fs.readFileSync(projectsPath, 'utf8');
    let projects = JSON.parse(projectsData);
    
    const projectIndex = projects.findIndex((p: any) => p.id === parseInt(req.params.id));
    if (projectIndex === -1) {
      return res.status(404).json({ error: "Project not found" });
    }
    
    projects.splice(projectIndex, 1);
    fs.writeFileSync(projectsPath, JSON.stringify(projects, null, 2));
    
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting project:", error);
    res.status(500).json({ error: "Failed to delete project" });
  }
});

export default router;