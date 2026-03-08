import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.products.list.path, async (_req, res) => {
    const items = await storage.getProducts();
    res.json(items);
  });

  // Seed data
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    const seedProducts = [
      {
        name: "Classic Silk Saree",
        price: "₹3,500",
        imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Men's Cotton Kurta",
        price: "₹1,200",
        imageUrl: "https://images.unsplash.com/photo-1596783083654-e0b49f50f249?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Kids Lehenga Choli",
        price: "₹1,800",
        imageUrl: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Bridal Lehenga",
        price: "₹12,000",
        imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Designer Sherwani",
        price: "₹8,500",
        imageUrl: "https://images.unsplash.com/photo-1614252339460-e14b2d56d95d?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Casual Kurti",
        price: "₹800",
        imageUrl: "https://images.unsplash.com/photo-1583391733958-650ac5d8f635?q=80&w=600&auto=format&fit=crop",
      }
    ];
    for (const p of seedProducts) {
      await storage.createProduct(p);
    }
  }

  return httpServer;
}