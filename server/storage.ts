import { db } from "./db";
import {
  coaches,
  reviews,
  users,
  type InsertCoach,
  type InsertReview,
  type InsertUser,
  type Coach,
  type Review,
  type User
} from "@shared/schema";
import { eq, like } from "drizzle-orm";

export interface PendingReview {
  id: number;
  coachName: string;
  coachInstagram: string | null;
  coachEmail: string | null;
  coachPhone: string | null;
  coachWhatsapp: string | null;
  ratingResponseTime: number | null;
  ratingKnowledge: number | null;
  ratingResults: number | null;
  ratingCommunication: number | null;
  communicationStyle: string | null;
  comment: string;
  authorName: string;
  proofUrl: string | null;
  status: string | null;
  createdAt: Date | null;
}

export interface IStorage {
  getCoaches(search?: string): Promise<Coach[]>;
  getCoach(id: number): Promise<Coach | undefined>;
  createReview(review: InsertReview): Promise<Review>;
  createCoach(coach: InsertCoach): Promise<Coach>;
  createUser(user: InsertUser): Promise<User>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUser(id: number): Promise<User | undefined>;
  getPendingReviews(): Promise<PendingReview[]>;
  getApprovedReviewsByCoachName(coachName: string): Promise<Review[]>;
  updateReviewStatus(id: number, status: string): Promise<Review | undefined>;
  getReview(id: number): Promise<Review | undefined>;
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

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getPendingReviews(): Promise<PendingReview[]> {
    const result = await db
      .select({
        id: reviews.id,
        coachName: reviews.coachName,
        coachInstagram: reviews.coachInstagram,
        coachEmail: reviews.coachEmail,
        coachPhone: reviews.coachPhone,
        coachWhatsapp: reviews.coachWhatsapp,
        ratingResponseTime: reviews.ratingResponseTime,
        ratingKnowledge: reviews.ratingKnowledge,
        ratingResults: reviews.ratingResults,
        ratingCommunication: reviews.ratingCommunication,
        communicationStyle: reviews.communicationStyle,
        comment: reviews.comment,
        authorName: reviews.authorName,
        proofUrl: reviews.proofUrl,
        status: reviews.status,
        createdAt: reviews.createdAt,
      })
      .from(reviews)
      .where(eq(reviews.status, 'pending'));
    return result;
  }

  async getApprovedReviewsByCoachName(coachName: string): Promise<Review[]> {
    const result = await db
      .select()
      .from(reviews)
      .where(eq(reviews.status, 'approved'));
    return result.filter(r => 
      r.coachName?.toLowerCase().includes(coachName.toLowerCase())
    );
  }

  async updateReviewStatus(id: number, status: string): Promise<Review | undefined> {
    const [review] = await db
      .update(reviews)
      .set({ status })
      .where(eq(reviews.id, id))
      .returning();
    return review;
  }

  async getReview(id: number): Promise<Review | undefined> {
    const [review] = await db.select().from(reviews).where(eq(reviews.id, id));
    return review;
  }
}

export const storage = new DatabaseStorage();
