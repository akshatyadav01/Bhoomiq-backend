import { pgTable, text, serial, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url").notNull(),
  images: jsonb("images").notNull(), // Carousel images
  disclaimer: text("disclaimer").notNull(), // Product disclaimer
  features: jsonb("features").notNull(),
  applications: jsonb("applications").notNull(),
  sizes: jsonb("sizes").notNull(),
  prices: jsonb("prices").notNull(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  message: text("message").notNull(),
  type: text("type").notNull(),
  location: text("location"),
});

export const insertProductSchema = createInsertSchema(products);
export const insertInquirySchema = createInsertSchema(inquiries);