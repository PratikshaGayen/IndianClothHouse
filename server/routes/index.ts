import type { Express } from "express";
import { type Server } from "http";
import { registerProductRoutes } from "./productRoutes";
import { seedProductsIfEmpty } from "../controllers/productController";

export async function registerRoutes(
  httpServer: Server,
  app: Express,
): Promise<Server> {
  registerProductRoutes(app);
  await seedProductsIfEmpty();
  return httpServer;
}
