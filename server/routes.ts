import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import bcrypt from "bcrypt";
import { registerObjectStorageRoutes } from "./replit_integrations/object_storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  registerObjectStorageRoutes(app);
  
  app.get(api.coaches.list.path, async (req, res) => {
    const search = req.query.search as string | undefined;
    const coaches = await storage.getCoaches(search);
    res.json(coaches);
  });

  app.get(api.coaches.get.path, async (req, res) => {
    const coach = await storage.getCoach(Number(req.params.id));
    if (!coach) {
      return res.status(404).json({ message: 'Coach not found' });
    }
    res.json(coach);
  });

  app.post(api.reviews.create.path, async (req, res) => {
    try {
      const input = api.reviews.create.input.parse(req.body);
      const review = await storage.createReview(input);
      res.status(201).json(review);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.auth.register.path, async (req, res) => {
    try {
      const input = api.auth.register.input.parse(req.body);
      
      if (input.verificationAnswer.trim().toLowerCase() !== "derek lunsford") {
        return res.status(400).json({
          message: "Incorrect verification answer",
          field: "verificationAnswer",
        });
      }
      
      const existingUser = await storage.getUserByEmail(input.email);
      if (existingUser) {
        return res.status(400).json({
          message: "Email already registered",
          field: "email",
        });
      }

      const hashedPassword = await bcrypt.hash(input.password, 10);
      
      let validatedProfilePicture: string | null = null;
      if (input.profilePicture && input.profilePicture.startsWith('/objects/uploads/')) {
        validatedProfilePicture = input.profilePicture;
      }
      
      const user = await storage.createUser({
        name: input.name,
        email: input.email,
        password: hashedPassword,
        instagram: input.instagram || null,
        profilePicture: validatedProfilePicture,
        isAthlete: input.isAthlete,
        isCoach: input.isCoach,
      });

      if (user.isCoach) {
        await storage.createCoach({
          userId: user.id,
          name: user.name,
          sport: "General",
          instagram: user.instagram,
          imageUrl: validatedProfilePicture,
        });
      }

      res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        isAthlete: user.isAthlete ?? false,
        isCoach: user.isCoach ?? false,
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed initial data if empty
  const existing = await storage.getCoaches();
  if (existing.length === 0) {
    await storage.createCoach({ name: "John Smith", sport: "Football", imageUrl: null });
    await storage.createCoach({ name: "Sarah Connor", sport: "Fitness", imageUrl: null });
    await storage.createCoach({ name: "Mike Tyson", sport: "Boxing", imageUrl: null });
  }

  return httpServer;
}
