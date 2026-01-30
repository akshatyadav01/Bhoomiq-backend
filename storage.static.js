// storage.static.js
import { dummyProducts } from "./dummyData.js";

class StaticDatabaseStorage {
  async getProductsStatic() {
    return dummyProducts;
  }

  async getProductStatic(id) {
    return dummyProducts.find((p) => p.id === Number(id));
  }

  async createInquiryStatic(insertInquiry) {
    console.log("📩 Dummy inquiry received:", insertInquiry);

    return {
      id: Date.now(),
      ...insertInquiry,
    };
  }

  async createProductStatic(insertProduct) {
    console.log("📦 Dummy product created:", insertProduct);

    return {
      id: Date.now(),
      ...insertProduct,
    };
  }
}

export const staticStorage = new StaticDatabaseStorage();
