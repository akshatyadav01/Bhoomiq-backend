import { products, inquiries } from "./shared/schemas.js";
import { db } from "./dbs.js";
import { eq } from "drizzle-orm";

class DatabaseStorage {
  async getProducts() {
    return await db.select().from(products);
  }

  async getProduct(id) {
    const result = await db
      .select()
      .from(products)
      .where(eq(products.id, id))
      .limit(1);

    return result[0];
  }

  async createInquiry(insertInquiry) {
    const result = await db.insert(inquiries).values(insertInquiry);
    return { id: result.insertId, ...insertInquiry };
  }

  async createProduct(insertProduct) {
    const result = await db.insert(products).values(insertProduct);
    return { id: result.insertId, ...insertProduct };
  }
}

export const storage = new DatabaseStorage();
