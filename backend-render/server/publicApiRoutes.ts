import { Router, Request, Response } from "express";
import { storage } from "./storage";
import fs from "fs";
import path from "path";

const router = Router();

// Path to the data JSON files
const VACANCIES_FILE = path.join(process.cwd(), 'data', 'vacancies.json');
const PROJECTS_FILE = path.join(process.cwd(), 'data', 'projects.json');

// Helper function to read vacancies from file
function readVacancies() {
  try {
    if (!fs.existsSync(VACANCIES_FILE)) {
      return [];
    }
    const data = fs.readFileSync(VACANCIES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading vacancies file:', error);
    return [];
  }
}

// Helper function to read projects from file
function readProjects() {
  try {
    if (!fs.existsSync(PROJECTS_FILE)) {
      return [];
    }
    const data = fs.readFileSync(PROJECTS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading projects file:', error);
    return [];
  }
}

// ===== PUBLIC VACANCY ROUTES =====
// Get all active vacancies
router.get("/vacancies", async (req: Request, res: Response) => {
  try {
    const allVacancies = readVacancies();
    // Filter to only active vacancies
    const activeVacancies = allVacancies.filter((vacancy: any) => vacancy.isActive === true);
    res.json(activeVacancies);
  } catch (error) {
    console.error("Error fetching vacancies:", error);
    res.status(500).json({ error: "Failed to fetch vacancies" });
  }
});

// Get a single vacancy (only if active)
router.get("/vacancies/:id", async (req: Request, res: Response) => {
  try {
    const allVacancies = readVacancies();
    const vacancy = allVacancies.find((v: any) => v.id === parseInt(req.params.id));
    if (!vacancy || !vacancy.isActive) {
      return res.status(404).json({ error: "Vacancy not found" });
    }
    res.json(vacancy);
  } catch (error) {
    console.error("Error fetching vacancy:", error);
    res.status(500).json({ error: "Failed to fetch vacancy" });
  }
});

// ===== PUBLIC PROJECTS ROUTES =====
// Get all projects
router.get("/projects", async (req: Request, res: Response) => {
  try {
    const projects = readProjects();
    res.json(projects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// Get a single project
router.get("/projects/:id", async (req: Request, res: Response) => {
  try {
    const projects = readProjects();
    const project = projects.find((p: any) => p.id === parseInt(req.params.id));
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    console.error("Error fetching project:", error);
    res.status(500).json({ error: "Failed to fetch project" });
  }
});

// ===== PUBLIC GALLERY ROUTES =====
// Get all active gallery images
router.get("/gallery", async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string | undefined;
    const images = await storage.getAllGalleryImages(category, true); // true for active only
    res.json(images);
  } catch (error) {
    console.error("Error fetching gallery images:", error);
    res.status(500).json({ error: "Failed to fetch gallery images" });
  }
});

// Get a single gallery image (only if active)
router.get("/gallery/:id", async (req: Request, res: Response) => {
  try {
    const image = await storage.getGalleryImage(parseInt(req.params.id));
    if (!image || !image.active) {
      return res.status(404).json({ error: "Gallery image not found" });
    }
    res.json(image);
  } catch (error) {
    console.error("Error fetching gallery image:", error);
    res.status(500).json({ error: "Failed to fetch gallery image" });
  }
});

// ===== PUBLIC CSI ROUTES =====
// Get all active CSI initiatives
router.get("/csi", async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string | undefined;
    const initiatives = await storage.getAllCsiInitiatives(category, true); // true for active only
    res.json(initiatives);
  } catch (error) {
    console.error("Error fetching CSI initiatives:", error);
    res.status(500).json({ error: "Failed to fetch CSI initiatives" });
  }
});

// Get a single CSI initiative (only if active)
router.get("/csi/:id", async (req: Request, res: Response) => {
  try {
    const initiative = await storage.getCsiInitiative(parseInt(req.params.id));
    if (!initiative || !initiative.active) {
      return res.status(404).json({ error: "CSI initiative not found" });
    }
    res.json(initiative);
  } catch (error) {
    console.error("Error fetching CSI initiative:", error);
    res.status(500).json({ error: "Failed to fetch CSI initiative" });
  }
});

export default router;