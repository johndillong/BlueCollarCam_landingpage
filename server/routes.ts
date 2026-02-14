import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/leads", async (req, res) => {
    const result = insertLeadSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: "Invalid lead data", errors: result.error.flatten() });
    }
    const lead = await storage.createLead(result.data);
    return res.status(201).json(lead);
  });

  app.get("/api/leads", async (_req, res) => {
    const leads = await storage.getLeads();
    return res.json(leads);
  });

  return httpServer;
}
