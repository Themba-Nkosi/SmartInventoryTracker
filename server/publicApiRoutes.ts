import { Router, Request, Response } from "express";
import { storage } from "./storage";

const router = Router();

// ===== PUBLIC VACANCY ROUTES =====
// Get all active vacancies
router.get("/vacancies", async (req: Request, res: Response) => {
  try {
    const vacancies = await storage.getAllVacancies(true); // true for active only
    res.json(vacancies);
  } catch (error) {
    console.error("Error fetching vacancies:", error);
    res.status(500).json({ error: "Failed to fetch vacancies" });
  }
});

// Get a single vacancy (only if active)
router.get("/vacancies/:id", async (req: Request, res: Response) => {
  try {
    const vacancy = await storage.getVacancy(parseInt(req.params.id));
    if (!vacancy || !vacancy.active) {
      return res.status(404).json({ error: "Vacancy not found" });
    }
    res.json(vacancy);
  } catch (error) {
    console.error("Error fetching vacancy:", error);
    res.status(500).json({ error: "Failed to fetch vacancy" });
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