import { Router, Request, Response } from "express";
import fs from "fs";
import path from "path";

const router = Router();

// Path to the vacancies JSON file
const VACANCIES_FILE = path.join(process.cwd(), 'data', 'vacancies.json');

// Helper function to ensure the data directory and file exist
function ensureVacanciesFile() {
  const dataDir = path.dirname(VACANCIES_FILE);
  
  // Create data directory if it doesn't exist
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  
  // Create vacancies file if it doesn't exist
  if (!fs.existsSync(VACANCIES_FILE)) {
    fs.writeFileSync(VACANCIES_FILE, JSON.stringify([], null, 2));
  }
}

// Helper function to read vacancies from file
function readVacancies() {
  try {
    ensureVacanciesFile();
    const data = fs.readFileSync(VACANCIES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading vacancies file:', error);
    return [];
  }
}

// Helper function to write vacancies to file
function writeVacancies(vacancies: any[]) {
  try {
    ensureVacanciesFile();
    fs.writeFileSync(VACANCIES_FILE, JSON.stringify(vacancies, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing vacancies file:', error);
    return false;
  }
}

// GET /api/vacancies - Get all vacancies
router.get("/", (req: Request, res: Response) => {
  try {
    const vacancies = readVacancies();
    res.json(vacancies);
  } catch (error) {
    console.error('Error retrieving vacancies:', error);
    res.status(500).json({ 
      error: "Failed to retrieve vacancies", 
      details: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

// GET /api/vacancies/:id - Get a specific vacancy
router.get("/:id", (req: Request, res: Response) => {
  try {
    const vacancies = readVacancies();
    const vacancy = vacancies.find((v: any) => v.id === parseInt(req.params.id));
    
    if (!vacancy) {
      return res.status(404).json({ error: "Vacancy not found" });
    }
    
    res.json(vacancy);
  } catch (error) {
    console.error('Error retrieving vacancy:', error);
    res.status(500).json({ 
      error: "Failed to retrieve vacancy", 
      details: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

// POST /api/vacancies - Add a new vacancy
router.post("/", (req: Request, res: Response) => {
  try {
    const { title, description, location, type, salary, requirements, isActive } = req.body;
    
    // Validate required fields
    if (!title || !description || !location || !type || !salary || !requirements) {
      return res.status(400).json({ 
        error: "Missing required fields", 
        required: ["title", "description", "location", "type", "salary", "requirements"]
      });
    }
    
    const vacancies = readVacancies();
    
    // Generate new ID
    const newId = vacancies.length > 0 ? Math.max(...vacancies.map((v: any) => v.id || 0)) + 1 : 1;
    
    // Create new vacancy object
    const newVacancy = {
      id: newId,
      title,
      description,
      location,
      type,
      salary,
      requirements,
      isActive: isActive !== undefined ? isActive : true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to vacancies array
    vacancies.push(newVacancy);
    
    // Write back to file
    if (writeVacancies(vacancies)) {
      res.status(201).json({ 
        message: "Vacancy created successfully", 
        vacancy: newVacancy 
      });
    } else {
      res.status(500).json({ error: "Failed to save vacancy to file" });
    }
    
  } catch (error) {
    console.error('Error creating vacancy:', error);
    res.status(500).json({ 
      error: "Failed to create vacancy", 
      details: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

// PUT /api/vacancies/:id - Update an existing vacancy
router.put("/:id", (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const { title, description, location, type, salary, requirements, isActive } = req.body;
    
    const vacancies = readVacancies();
    const vacancyIndex = vacancies.findIndex((v: any) => v.id === id);
    
    if (vacancyIndex === -1) {
      return res.status(404).json({ error: "Vacancy not found" });
    }
    
    // Update vacancy
    const updatedVacancy = {
      ...vacancies[vacancyIndex],
      ...(title && { title }),
      ...(description && { description }),
      ...(location && { location }),
      ...(type && { type }),
      ...(salary && { salary }),
      ...(requirements && { requirements }),
      ...(isActive !== undefined && { isActive }),
      updatedAt: new Date().toISOString()
    };
    
    vacancies[vacancyIndex] = updatedVacancy;
    
    // Write back to file
    if (writeVacancies(vacancies)) {
      res.json({ 
        message: "Vacancy updated successfully", 
        vacancy: updatedVacancy 
      });
    } else {
      res.status(500).json({ error: "Failed to save vacancy to file" });
    }
    
  } catch (error) {
    console.error('Error updating vacancy:', error);
    res.status(500).json({ 
      error: "Failed to update vacancy", 
      details: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

// DELETE /api/vacancies/:id - Delete a vacancy
router.delete("/:id", (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const vacancies = readVacancies();
    const vacancyIndex = vacancies.findIndex((v: any) => v.id === id);
    
    if (vacancyIndex === -1) {
      return res.status(404).json({ error: "Vacancy not found" });
    }
    
    // Remove vacancy
    const deletedVacancy = vacancies.splice(vacancyIndex, 1)[0];
    
    // Write back to file
    if (writeVacancies(vacancies)) {
      res.json({ 
        message: "Vacancy deleted successfully", 
        vacancy: deletedVacancy 
      });
    } else {
      res.status(500).json({ error: "Failed to save changes to file" });
    }
    
  } catch (error) {
    console.error('Error deleting vacancy:', error);
    res.status(500).json({ 
      error: "Failed to delete vacancy", 
      details: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

export default router;