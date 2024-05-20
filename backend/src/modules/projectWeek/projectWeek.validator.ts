import { inspect } from "node:util";
import { boolean, z } from "zod";

const isIntern = z.boolean();
const adminsComment = z.string();
const courseId = z.string();
const userId = z.string();
const projectId = z.string();
const weekId = z.string();
const sent = z.boolean();

export const createProjectWeek = z.object({
  body: z.object({
    isIntern,
    adminsComment,
    courseId,
    userId,
    projectId,
    weekId,
  }),
});

export const updateProjectWeek = z.object({
  body: z.object({
    sent,
  }),
});

export const sentProjectWeek = z.object({
  body: z.object({
    sent,
  }),
});

export const projectWeekValidator = {
  createProjectWeek,
  updateProjectWeek,
  sentProjectWeek,
};

/*
https://github.com/colinhacks/zod/issues/2461
const ZodStringNumberOrNull = z
  .string()
  .transform((value) => (value === '' ? null : value))
  .nullable()
  .refine((value) => value === null || !isNaN(Number(value)), {
    message: 'Invalid number',
  })
  .transform((value) => (value === null ? null : Number(value)));

*/
