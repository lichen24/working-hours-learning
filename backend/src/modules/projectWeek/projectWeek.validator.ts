import { z } from "zod";

const isIntern = z.coerce.boolean();
const week = z.coerce.number().positive();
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
  week,
});

export const updateProjectWeek = z.object({
    body: z.object({
      isIntern,
      adminsComment,
      courseId,
      userId,
      projectId,
      weekId
    })
})

export const projectWeekValidator = {
  createProjectWeek, updateProjectWeek
}