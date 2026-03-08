import { products, type Product, type InsertProduct } from "@shared/schema";
import { db, hasDatabase } from "./db";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(): Promise<Product[]> {
    if (!db) {
      throw new Error("Database is not configured");
    }
    return await db.select().from(products);
  }
  
  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    if (!db) {
      throw new Error("Database is not configured");
    }
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }
}

export class MemoryStorage implements IStorage {
  private items: Product[] = [];
  private nextId = 1;

  async getProducts(): Promise<Product[]> {
    return this.items;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const product: Product = {
      id: this.nextId++,
      ...insertProduct,
    };
    this.items.push(product);
    return product;
  }
}

export const storage = hasDatabase ? new DatabaseStorage() : new MemoryStorage();
