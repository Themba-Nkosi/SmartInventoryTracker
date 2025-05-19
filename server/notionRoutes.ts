import express from 'express';
import { findDatabaseByTitle, getProjects, getVacancies } from './notion';

const router = express.Router();

// Get all projects from Notion
router.get('/projects', async (req, res) => {
  try {
    const projectsDatabase = await findDatabaseByTitle('Projects');
    
    if (!projectsDatabase) {
      return res.status(404).json({ 
        message: 'Projects database not found in Notion. Please run setup script first.' 
      });
    }
    
    const projects = await getProjects(projectsDatabase.id);
    return res.json(projects);
  } catch (error) {
    console.error('Error fetching projects from Notion:', error);
    return res.status(500).json({ 
      message: 'Failed to fetch projects from Notion', 
      error: (error as Error).message 
    });
  }
});

// Get all vacancies from Notion
router.get('/vacancies', async (req, res) => {
  try {
    const vacanciesDatabase = await findDatabaseByTitle('Vacancies');
    
    if (!vacanciesDatabase) {
      return res.status(404).json({ 
        message: 'Vacancies database not found in Notion. Please run setup script first.' 
      });
    }
    
    const vacancies = await getVacancies(vacanciesDatabase.id);
    return res.json(vacancies);
  } catch (error) {
    console.error('Error fetching vacancies from Notion:', error);
    return res.status(500).json({ 
      message: 'Failed to fetch vacancies from Notion', 
      error: (error as Error).message 
    });
  }
});

// Get a single project by ID
router.get('/projects/:id', async (req, res) => {
  try {
    const projectsDatabase = await findDatabaseByTitle('Projects');
    
    if (!projectsDatabase) {
      return res.status(404).json({ 
        message: 'Projects database not found in Notion. Please run setup script first.' 
      });
    }
    
    const projects = await getProjects(projectsDatabase.id);
    const project = projects.find(p => p.id === req.params.id);
    
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    
    return res.json(project);
  } catch (error) {
    console.error('Error fetching project from Notion:', error);
    return res.status(500).json({ 
      message: 'Failed to fetch project from Notion', 
      error: (error as Error).message 
    });
  }
});

// Get a single vacancy by ID
router.get('/vacancies/:id', async (req, res) => {
  try {
    const vacanciesDatabase = await findDatabaseByTitle('Vacancies');
    
    if (!vacanciesDatabase) {
      return res.status(404).json({ 
        message: 'Vacancies database not found in Notion. Please run setup script first.' 
      });
    }
    
    const vacancies = await getVacancies(vacanciesDatabase.id);
    const vacancy = vacancies.find(v => v.id === req.params.id);
    
    if (!vacancy) {
      return res.status(404).json({ message: 'Vacancy not found' });
    }
    
    return res.json(vacancy);
  } catch (error) {
    console.error('Error fetching vacancy from Notion:', error);
    return res.status(500).json({ 
      message: 'Failed to fetch vacancy from Notion', 
      error: (error as Error).message 
    });
  }
});

export default router;