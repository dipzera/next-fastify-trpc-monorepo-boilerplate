import { desc } from "drizzle-orm";
import { type NewPost, type Post, posts } from "../db";
import type { Database } from "../types";

export class PostService {
  db: Database;

  constructor(db: Database) {
    this.db = db;
  }

  async createPost(input: { name: string }): Promise<Post> {
    const newPost: NewPost = {
      name: input.name,
    };

    const [post] = await this.db.insert(posts).values(newPost).returning();
    if (!post) throw new Error("Failed to create post");
    return post;
  }

  async getLatestPost(): Promise<Post | null> {
    const [post] = await this.db
      .select()
      .from(posts)
      .orderBy(desc(posts.createdAt))
      .limit(1);

    return post ?? null;
  }

  async getPosts(): Promise<Post[]> {
    return await this.db.select().from(posts).orderBy(desc(posts.createdAt));
  }
}
