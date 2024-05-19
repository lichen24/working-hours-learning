import { inspect } from "node:util";
import { z } from "zod";

const isIntern = z.coerce.boolean();
const adminsComment = z.coerce.string();
const courseId = z.coerce.string();
const userId = z.coerce.string();
const projectId = z.coerce.string();
const weekId = z.coerce.string();

export const createProjectWeek = z.object({
  isIntern,
  adminsComment,
  courseId,
  userId,
  projectId,
  weekId,
});

export const updateProjectWeek = z.object({
  body: z.object({
    isIntern,
    adminsComment,
    courseId,
    userId,
    projectId,
    weekId,
  }),
});

export const projectWeekValidator = {
  createProjectWeek,
  updateProjectWeek,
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