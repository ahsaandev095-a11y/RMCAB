import { db } from "./db";
import {
  coaches,
  reviews,
  type InsertCoach,
  type InsertReview,
  type Coach,
  type Review
} from "@shared/schema";
import { eq, like } from "drizzle-orm";

export interface IStorage {
  getCoaches(search?: string): Promise<Coach[]>;
  getCoach(id: number): Promise<Coach | undefined>;
  createReview(review: InsertReview): Promise<Review>;
  createCoach(coach: InsertCoach): Promise<Coach>;
}

export class DatabaseStorage implements IStorage {
  async getCoaches(search?: string): Promise<Coach[]> {
    if (search) {
      return await db.select().from(coaches).where(like(coaches.name, `%${search}%`));
    }
    return await db.select().from(coaches);
  }

  async getCoach(id: number): Promise<Coach | undefined> {
    const [coach] = await db.select().from(coaches).where(eq(coaches.id, id));
    return coach;
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const [review] = await db.insert(reviews).values(insertReview).returning();
    return review;
  }

  async createCoach(insertCoach: InsertCoach): Promise<Coach> {
    const [coach] = await db.insert(coaches).values(insertCoach).returning();
    return coach;
  }
}

export const storage = new DatabaseStorage();
