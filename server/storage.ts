import { 
  type User, 
  type InsertUser, 
  type ContactSubmission, 
  type InsertContactSubmission,
  type Vacancy,
  type InsertVacancy,
  type GalleryImage,
  type InsertGalleryImage,
  type CsiInitiative,
  type InsertCsiInitiative,
  users,
  contactSubmissions,
  vacancies,
  galleryImages,
  csiInitiatives
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, asc } from "drizzle-orm";

// Modify the interface with all needed CRUD methods
export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  validateUserCredentials(username: string, password: string): Promise<User | null>;
  updateUserPassword(username: string, newPassword: string): Promise<User | null>;
  
  // Contact submissions methods
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
  
  // Vacancy methods
  createVacancy(vacancy: InsertVacancy): Promise<Vacancy>;
  updateVacancy(id: number, vacancy: Partial<InsertVacancy>): Promise<Vacancy | null>;
  getVacancy(id: number): Promise<Vacancy | null>;
  getAllVacancies(activeOnly?: boolean): Promise<Vacancy[]>;
  deleteVacancy(id: number): Promise<boolean>;
  
  // Gallery methods
  createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage>;
  updateGalleryImage(id: number, image: Partial<InsertGalleryImage>): Promise<GalleryImage | null>;
  getGalleryImage(id: number): Promise<GalleryImage | null>;
  getAllGalleryImages(category?: string, activeOnly?: boolean): Promise<GalleryImage[]>;
  deleteGalleryImage(id: number): Promise<boolean>;
  
  // CSI methods
  createCsiInitiative(initiative: InsertCsiInitiative): Promise<CsiInitiative>;
  updateCsiInitiative(id: number, initiative: Partial<InsertCsiInitiative>): Promise<CsiInitiative | null>;
  getCsiInitiative(id: number): Promise<CsiInitiative | null>;
  getAllCsiInitiatives(category?: string, activeOnly?: boolean): Promise<CsiInitiative[]>;
  deleteCsiInitiative(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }
  
  async validateUserCredentials(username: string, password: string): Promise<User | null> {
    const user = await this.getUserByUsername(username);
    if (!user || user.password !== password) { // In a real app, use bcrypt for password comparison
      return null;
    }
    return user;
  }

  async updateUserPassword(username: string, newPassword: string): Promise<User | null> {
    const result = await db.update(users)
      .set({ password: newPassword, updatedAt: new Date() })
      .where(eq(users.username, username))
      .returning();
    return result[0] || null;
  }

  // Contact submissions methods
  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const result = await db.insert(contactSubmissions).values(submission).returning();
    return result[0];
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return await db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt));
  }
  
  // Vacancy methods
  async createVacancy(vacancy: InsertVacancy): Promise<Vacancy> {
    const result = await db.insert(vacancies).values(vacancy).returning();
    return result[0];
  }
  
  async updateVacancy(id: number, vacancy: Partial<InsertVacancy>): Promise<Vacancy | null> {
    const result = await db.update(vacancies)
      .set({ ...vacancy, updatedAt: new Date() })
      .where(eq(vacancies.id, id))
      .returning();
    return result[0] || null;
  }
  
  async getVacancy(id: number): Promise<Vacancy | null> {
    const result = await db.select().from(vacancies).where(eq(vacancies.id, id)).limit(1);
    return result[0] || null;
  }
  
  async getAllVacancies(activeOnly = false): Promise<Vacancy[]> {
    let query = db.select().from(vacancies);
    
    if (activeOnly) {
      query = query.where(eq(vacancies.active, true));
    }
    
    return await query.orderBy(desc(vacancies.createdAt));
  }
  
  async deleteVacancy(id: number): Promise<boolean> {
    const result = await db.delete(vacancies).where(eq(vacancies.id, id)).returning();
    return result.length > 0;
  }
  
  // Gallery methods
  async createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage> {
    const result = await db.insert(galleryImages).values(image).returning();
    return result[0];
  }
  
  async updateGalleryImage(id: number, image: Partial<InsertGalleryImage>): Promise<GalleryImage | null> {
    const result = await db.update(galleryImages)
      .set({ ...image, updatedAt: new Date() })
      .where(eq(galleryImages.id, id))
      .returning();
    return result[0] || null;
  }
  
  async getGalleryImage(id: number): Promise<GalleryImage | null> {
    const result = await db.select().from(galleryImages).where(eq(galleryImages.id, id)).limit(1);
    return result[0] || null;
  }
  
  async getAllGalleryImages(category?: string, activeOnly = false): Promise<GalleryImage[]> {
    let query = db.select().from(galleryImages);
    
    if (category && category !== 'all') {
      query = query.where(eq(galleryImages.category, category));
    }
    
    if (activeOnly) {
      query = query.where(eq(galleryImages.active, true));
    }
    
    return await query.orderBy(asc(galleryImages.sortOrder), desc(galleryImages.createdAt));
  }
  
  async deleteGalleryImage(id: number): Promise<boolean> {
    const result = await db.delete(galleryImages).where(eq(galleryImages.id, id)).returning();
    return result.length > 0;
  }
  
  // CSI methods
  async createCsiInitiative(initiative: InsertCsiInitiative): Promise<CsiInitiative> {
    const result = await db.insert(csiInitiatives).values(initiative).returning();
    return result[0];
  }
  
  async updateCsiInitiative(id: number, initiative: Partial<InsertCsiInitiative>): Promise<CsiInitiative | null> {
    const result = await db.update(csiInitiatives)
      .set({ ...initiative, updatedAt: new Date() })
      .where(eq(csiInitiatives.id, id))
      .returning();
    return result[0] || null;
  }
  
  async getCsiInitiative(id: number): Promise<CsiInitiative | null> {
    const result = await db.select().from(csiInitiatives).where(eq(csiInitiatives.id, id)).limit(1);
    return result[0] || null;
  }
  
  async getAllCsiInitiatives(category?: string, activeOnly = false): Promise<CsiInitiative[]> {
    let query = db.select().from(csiInitiatives);
    
    if (category && category !== 'all') {
      query = query.where(eq(csiInitiatives.category, category));
    }
    
    if (activeOnly) {
      query = query.where(eq(csiInitiatives.active, true));
    }
    
    return await query.orderBy(asc(csiInitiatives.sortOrder), desc(csiInitiatives.createdAt));
  }
  
  async deleteCsiInitiative(id: number): Promise<boolean> {
    const result = await db.delete(csiInitiatives).where(eq(csiInitiatives.id, id)).returning();
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
