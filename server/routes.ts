import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth } from "./replit_integrations/auth";
import { registerObjectStorageRoutes } from "./replit_integrations/object_storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Set up authentication
  await setupAuth(app);
  
  // Object storage
  registerObjectStorageRoutes(app);

  app.get(api.clips.list.path, async (req, res) => {
    const clips = await storage.getClips();
    res.json(clips);
  });

  app.get(api.clips.get.path, async (req, res) => {
    const clip = await storage.getClip(Number(req.params.id));
    if (!clip) {
      return res.status(404).json({ message: 'Clip not found' });
    }
    res.json(clip);
  });

  app.post(api.clips.create.path, async (req, res) => {
    try {
      const input = api.clips.create.input.parse(req.body);
      // If using auth: if (req.user) input.createdBy = req.user.id;
      const clip = await storage.createClip(input);
      res.status(201).json(clip);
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

  app.delete(api.clips.delete.path, async (req, res) => {
    await storage.deleteClip(Number(req.params.id));
    res.sendStatus(204);
  });

  app.post(api.subscriptions.create.path, async (req, res) => {
    try {
      const input = api.subscriptions.create.input.parse(req.body);
      const sub = await storage.createSubscription(input);
      res.status(201).json(sub);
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

  app.get(api.subscriptions.mySubscription.path, async (req, res) => {
    // Check auth
    if (!req.isAuthenticated()) {
       // Return empty or 401. For now, returning null/empty is safer for frontend that might expect it.
       return res.json(undefined);
    }
    const userId = (req.user as any).id; // Replit Auth user ID
    const sub = await storage.getSubscriptionByUserId(userId);
    res.json(sub);
  });

  // Seed data
  seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const clips = await storage.getClips();
  if (clips.length === 0) {
    await storage.createClip({
      title: "City Traffic Time Lapse",
      description: "Busy city street at night, 4k resolution.",
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", // Sample video
      duration: 15,
      category: "10-20s",
      tags: ["city", "night", "traffic"],
      watermarkUrl: "https://via.placeholder.com/150",
      createdBy: null
    });
    await storage.createClip({
      title: "Nature Stream",
      description: "Calm stream in the forest.",
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      duration: 25,
      category: "20-30s",
      tags: ["nature", "water", "forest"],
      createdBy: null
    });
  }
}
