import type { Request, Response } from "express";
import type { InsertProduct } from "@shared/schema";
import { storage } from "../storage";

const seedProducts: InsertProduct[] = [
  {
    name: "Classic Silk Saree",
    price: "Rs 3,500",
    imageUrl:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Men's Cotton Kurta",
    price: "Rs 1,200",
    imageUrl:
      "https://images.unsplash.com/photo-1596783083654-e0b49f50f249?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Kids Lehenga Choli",
    price: "Rs 1,800",
    imageUrl:
      "https://m.media-amazon.com/images/I/710K-TwfgBL._SY741_.jpg",
  },
  {
    name: "Bridal Lehenga",
    price: "Rs 12,000",
    imageUrl:
      "https://www.cdnensemble.xyz/pub/media/catalog/product/cache/391a5e1abf666a8c41861a6cd6227bf9/1/4/14225ttb19-1.jpg",
  },
  {
    name: "Designer Sherwani",
    price: "Rs 8,500",
    imageUrl:
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTJAuIXAxybaqXULskYpF9LifmBHSKl6QtY7Y-vdzEDiK9MpYpjSTnfPYaUnR1M6cPflsWqcsowNTIiNChYzqjk-I-MDBEAMWS1y1CMpWtebRrB4oc9UGvLpQ",
  },
  {
    name: "Casual Kurti",
    price: "Rs 800",
    imageUrl:
      "https://m.media-amazon.com/images/I/71X5DF+c+gL._SX522_.jpg",
  },
];

export async function listProducts(_req: Request, res: Response) {
  const items = await storage.getProducts();
  res.json(items);
}

export async function seedProductsIfEmpty() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length > 0) {
    return;
  }

  for (const product of seedProducts) {
    await storage.createProduct(product);
  }
}
