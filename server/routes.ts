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

  // Get coaches with calculated ratings from approved reviews
  app.get("/api/coaches-with-ratings", async (req, res) => {
    const search = req.query.search as string | undefined;
    const coachesWithRatings = await storage.getCoachesWithRatings(search);
    res.json(coachesWithRatings);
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
      if (!req.session.userId) {
        return res.status(401).json({
          message: "You must be logged in to submit a review",
        });
      }

      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(401).json({
          message: "User not found",
        });
      }

      if (!user.isAthlete) {
        return res.status(403).json({
          message: "Only athletes can submit reviews",
        });
      }

      const input = api.reviews.create.input.parse(req.body);
      
      const reviewData = {
        coachName: input.coachName,
        coachInstagram: input.coachInstagram || null,
        coachEmail: input.coachEmail || null,
        coachPhone: input.coachPhone || null,
        coachWhatsapp: input.coachWhatsapp || null,
        coachingPlatform: input.coachingPlatform || null,
        ratingResponseTime: input.ratingResponseTime || null,
        ratingKnowledge: input.ratingKnowledge || null,
        ratingResults: input.ratingResults || null,
        ratingCommunication: input.ratingCommunication || null,
        communicationStyle: input.communicationStyle || null,
        comment: input.comment,
        proofUrl: input.proofUrl || null,
        authorName: user.name,
        userId: user.id,
        status: 'pending',
      };
      
      const review = await storage.createReview(reviewData);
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

  app.get(api.reviews.getByCoachName.path, async (req, res) => {
    const coachName = decodeURIComponent(String(req.params.coachName));
    const approvedReviews = await storage.getApprovedReviewsByCoachName(coachName);
    res.json(approvedReviews.map(r => ({
      ...r,
      createdAt: r.createdAt?.toISOString() ?? null,
    })));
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

      req.session.userId = user.id;
      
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

  app.post(api.auth.login.path, async (req, res) => {
    try {
      const input = api.auth.login.input.parse(req.body);
      
      const user = await storage.getUserByEmail(input.email);
      if (!user) {
        return res.status(401).json({
          message: "Invalid email or password",
        });
      }

      const validPassword = await bcrypt.compare(input.password, user.password);
      if (!validPassword) {
        return res.status(401).json({
          message: "Invalid email or password",
        });
      }

      req.session.userId = user.id;
      
      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        isAthlete: user.isAthlete ?? false,
        isCoach: user.isCoach ?? false,
        role: user.role ?? 'user',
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

  app.post(api.auth.logout.path, (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ success: false });
      }
      res.clearCookie('connect.sid');
      res.json({ success: true });
    });
  });

  app.get(api.auth.me.path, async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      isAthlete: user.isAthlete ?? false,
      isCoach: user.isCoach ?? false,
      profilePicture: user.profilePicture,
      role: user.role ?? 'user',
    });
  });

  // Admin routes
  app.get(api.admin.pendingReviews.path, async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: "Admin access required" });
    }

    const pendingReviews = await storage.getPendingReviews();
    res.json(pendingReviews.map(r => ({
      ...r,
      createdAt: r.createdAt?.toISOString() ?? null,
    })));
  });

  app.post(api.admin.approveReview.path, async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: "Admin access required" });
    }

    const reviewId = Number(req.params.id);
    const review = await storage.getReview(reviewId);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    await storage.updateReviewStatus(reviewId, 'approved');
    res.json({ success: true });
  });

  app.post(api.admin.rejectReview.path, async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: "Admin access required" });
    }

    const reviewId = Number(req.params.id);
    const review = await storage.getReview(reviewId);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    await storage.updateReviewStatus(reviewId, 'rejected');
    res.json({ success: true });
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
