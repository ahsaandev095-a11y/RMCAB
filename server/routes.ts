import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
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

  // Seed initial data if empty
  const existing = await storage.getCoaches();
  if (existing.length === 0) {
    await storage.createCoach({ name: "John Smith", sport: "Football", imageUrl: null });
    await storage.createCoach({ name: "Sarah Connor", sport: "Fitness", imageUrl: null });
    await storage.createCoach({ name: "Mike Tyson", sport: "Boxing", imageUrl: null });
  }

  return httpServer;
}
