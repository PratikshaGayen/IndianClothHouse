import type { Express } from "express";
import { api } from "@shared/routes";
import { listProducts } from "../controllers/productController";

export function registerProductRoutes(app: Express) {
  app.get(api.products.list.path, listProducts);
}
