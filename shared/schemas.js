import {
  mysqlTable,
  int,
  varchar,
  text,
  json
} from "drizzle-orm/mysql-core";

import { createInsertSchema } from "drizzle-zod";

export const products = mysqlTable("products", {
  id: int("id").primaryKey().autoincrement(),

  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 100 }).notNull(),

  imageUrl: text("image_url").notNull(),

  images: json("images").notNull(),
  disclaimer: text("disclaimer").notNull(),
  features: json("features").notNull(),
  applications: json("applications").notNull(),
  sizes: json("sizes").notNull(),
  prices: json("prices").notNull(),
});

export const inquiries = mysqlTable("inquiries", {
  id: int("id").primaryKey().autoincrement(),

  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  message: text("message").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  location: varchar("location", { length: 255 }),
});

export const insertProductSchema = createInsertSchema(products);
export const insertInquirySchema = createInsertSchema(inquiries);
