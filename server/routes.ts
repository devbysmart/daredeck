import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/prompts/random/:type", async (req, res) => {
    const typeSchema = z.enum(["truth", "dare"]);
    const result = typeSchema.safeParse(req.params.type);
    
    if (!result.success) {
      return res.status(400).json({ error: "Invalid prompt type" });
    }
    
    const prompt = await storage.getRandomPrompt(result.data);
    
    if (!prompt) {
      return res.status(404).json({ error: "No prompts found" });
    }
    
    res.json(prompt);
  });

  const httpServer = createServer(app);

  return httpServer;
}
