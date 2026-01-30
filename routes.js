import { storage } from "./storages.js";
import { staticStorage } from "./storage.static.js";
import { api } from "./shared/routes.js";
import { z } from "zod";

export async function registerRoutes(httpServer, app) {
  // Product Routes
  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  // Inquiry Routes
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Seed Data (if empty)
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    console.log("Seeding database with initial products...");
    
    const productsToSeed = [
      {
        name: "U-Cut Compostable Bags",
        description: "Durable and eco-friendly U-cut bags perfect for daily grocery shopping. Made from corn starch.",
        category: "Bags",
        imageUrl: "https://images.unsplash.com/photo-1605600659873-d808a13a4d2d?auto=format&fit=crop&q=80&w=600",
        images: ["https://images.unsplash.com/photo-1605600659873-d808a13a4d2d?auto=format&fit=crop&q=80&w=600", "https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=800"],
        disclaimer: "Product colors and dimensions may vary slightly from the images shown. Minimum order quantity applies for customized printing.",
        features: ["100% Compostable", "High Strength", "Water Resistant"],
        applications: ["Grocery", "Retail", "Vegetable Markets"],
        sizes: ["Small", "Medium", "Large"],
        prices: { "Small": 120, "Medium": 250, "Large": 450 }
      },
      {
        name: "Garbage Bags",
        description: "Heavy-duty biodegradable garbage bags that break down naturally without leaving microplastics.",
        category: "Bags",
        imageUrl: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=600",
        images: ["https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=600", "https://images.unsplash.com/photo-1621451537084-482c73073a0f?q=80&w=800"],
        disclaimer: "Garbage bags are designed for waste disposal only. Keep away from children to avoid suffocation.",
        features: ["Leak Proof", "Odor Locking", "Certified Compostable"],
        applications: ["Home Waste", "Office Waste", "Industrial"],
        sizes: ["15L", "30L", "60L"],
        prices: { "15L": 80, "30L": 150, "60L": 280 }
      },
      {
        name: "D-Cut Carry Bags",
        description: "Premium D-cut bags with reinforced handles for heavier loads and branding opportunities.",
        category: "Bags",
        imageUrl: "https://images.unsplash.com/photo-1595246140625-573b715e11d3?auto=format&fit=crop&q=80&w=600",
        images: ["https://images.unsplash.com/photo-1595246140625-573b715e11d3?auto=format&fit=crop&q=80&w=600", "https://images.unsplash.com/photo-1601599561213-832382fd07ba?q=80&w=800"],
        disclaimer: "Reinforced handles for extra strength. Custom printing available on request.",
        features: ["Custom Printable", "Soft Texture", "Eco-Friendly Ink"],
        applications: ["Fashion Retail", "Events", "Gifting"],
        sizes: ["Standard", "Large"],
        prices: { "Standard": 300, "Large": 500 }
      },
      {
        name: "Bio-Hazard Bags",
        description: "Specialized compostable bags for medical and bio-hazard waste disposal.",
        category: "Medical",
        imageUrl: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&q=80&w=600",
        images: ["https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&q=80&w=600"],
        disclaimer: "Medical grade certified. Safe for autoclave disposal.",
        features: ["Medical Grade", "Color Coded", "Safe Disposal"],
        applications: ["Hospitals", "Clinics", "Labs"],
        sizes: ["Various"],
        prices: { "Various": 500 }
      },
      {
        name: "Grocery Bags",
        description: "Lightweight yet strong bags designed specifically for carrying fresh produce.",
        category: "Bags",
        imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600",
        images: ["https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600"],
        disclaimer: "Rolls are food-grade certified. Store in a cool, dry place.",
        features: ["Breathable", "Food Safe", "Transparent"],
        applications: ["Supermarkets", "Farmers Markets"],
        sizes: ["1kg", "2kg", "5kg"],
        prices: { "1kg": 45, "2kg": 85, "5kg": 200 }
      }
    ];

    for (const p of productsToSeed) {
      await storage.createProduct(p);
    }
    console.log("Seeding complete.");
  }

  return httpServer;
}