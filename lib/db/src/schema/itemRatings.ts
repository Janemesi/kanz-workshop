import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const itemRatingsTable = pgTable("item_ratings", {
  id: serial("id").primaryKey(),
  menuItemId: integer("menu_item_id").notNull(),
  customerName: text("customer_name").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertItemRatingSchema = createInsertSchema(itemRatingsTable).omit({ id: true, createdAt: true });
export type InsertItemRating = z.infer<typeof insertItemRatingSchema>;
export type ItemRating = typeof itemRatingsTable.$inferSelect;
