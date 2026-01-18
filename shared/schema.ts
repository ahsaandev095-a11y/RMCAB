import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  instagram: text("instagram"),
  profilePicture: text("profile_picture"),
  isAthlete: integer("is_athlete", { mode: "boolean" }).default(false),
  isCoach: integer("is_coach", { mode: "boolean" }).default(false),
  role: text("role").default("user"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const coaches = sqliteTable("coaches", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id").references(() => users.id),
  name: text("name").notNull(),
  sport: text("sport").notNull(),
  instagram: text("instagram"),
  phone: text("phone"),
  imageUrl: text("image_url"),
  rating: integer("rating").default(0),
  reviewCount: integer("review_count").default(0),
});

export const reviews = sqliteTable("reviews", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  coachId: integer("coach_id"),
  userId: integer("user_id").references(() => users.id),
  coachName: text("coach_name").notNull(),
  coachInstagram: text("coach_instagram"),
  coachEmail: text("coach_email"),
  coachPhone: text("coach_phone"),
  coachWhatsapp: text("coach_whatsapp"),
  coachingPlatform: text("coaching_platform"),
  ratingResponseTime: integer("rating_response_time"),
  ratingKnowledge: integer("rating_knowledge"),
  ratingResults: integer("rating_results"),
  ratingCommunication: integer("rating_communication"),
  communicationStyle: text("communication_style"),
  comment: text("comment").notNull(),
  authorName: text("author_name").notNull(),
  proofUrl: text("proof_url"),
  status: text("status").default("pending"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertCoachSchema = createInsertSchema(coaches).omit({ id: true });
export const insertReviewSchema = createInsertSchema(reviews).omit({ id: true, createdAt: true });

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Coach = typeof coaches.$inferSelect;
export type InsertCoach = z.infer<typeof insertCoachSchema>;
export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;
