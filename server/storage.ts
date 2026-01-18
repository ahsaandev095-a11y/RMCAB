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

export interface PendingReviewWithCoach {
  id: number;
  coachId: number;
  rating: number;
  ratingResponseTime: number | null;
  ratingKnowledge: number | null;
  ratingResults: number | null;
  ratingCommunication: number | null;
  comment: string;
  authorName: string;
  proofUrl: string | null;
  status: string | null;
  createdAt: Date | null;
  coachName: string;
  coachInstagram: string | null;
  coachPhone: string | null;
}

export interface IStorage {
  getCoaches(search?: string): Promise<Coach[]>;
  getCoach(id: number): Promise<Coach | undefined>;
  createReview(review: InsertReview): Promise<Review>;
  createCoach(coach: InsertCoach): Promise<Coach>;
  createUser(user: InsertUser): Promise<User>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUser(id: number): Promise<User | undefined>;
  getPendingReviews(): Promise<PendingReviewWithCoach[]>;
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

  async getPendingReviews(): Promise<PendingReviewWithCoach[]> {
    const result = await db
      .select({
        id: reviews.id,
        coachId: reviews.coachId,
        rating: reviews.rating,
        ratingResponseTime: reviews.ratingResponseTime,
        ratingKnowledge: reviews.ratingKnowledge,
        ratingResults: reviews.ratingResults,
        ratingCommunication: reviews.ratingCommunication,
        comment: reviews.comment,
        authorName: reviews.authorName,
        proofUrl: reviews.proofUrl,
        status: reviews.status,
        createdAt: reviews.createdAt,
        coachName: coaches.name,
        coachInstagram: coaches.instagram,
        coachPhone: coaches.phone,
      })
      .from(reviews)
      .innerJoin(coaches, eq(reviews.coachId, coaches.id))
      .where(eq(reviews.status, 'pending'));
    return result;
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
