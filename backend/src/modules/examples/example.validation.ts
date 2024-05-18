import { z } from "zod";

export const exampleIdSchema = z.object({
  params: z.object({
    id: z.number({ message: "id must be a number" }),
  }),
  body: z.object({}),
  query: z.object({}),
});
