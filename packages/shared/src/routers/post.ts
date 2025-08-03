import { z } from "zod";
import { PostService } from "../services/post";
import { createTRPCRouter, publicProcedure } from "../trpc";

export const CreatePostInput = z.object({
  name: z.string().min(1),
});

export const postRouter = createTRPCRouter({
  hello: publicProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input }) => {
      return {
        greeting: `Hello ${input.text}`,
      };
    }),

  create: publicProcedure
    .input(CreatePostInput)
    .mutation(async ({ ctx, input }) => {
      const postService = new PostService(ctx.db);
      const post = await postService.createPost(input);

      return {
        post,
      };
    }),

  getLatest: publicProcedure.query(async ({ ctx }) => {
    const postService = new PostService(ctx.db);
    return await postService.getLatestPost();
  }),
});
