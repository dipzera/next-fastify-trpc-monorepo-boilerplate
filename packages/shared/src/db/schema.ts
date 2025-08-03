import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const posts = pgTable("Post", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;
