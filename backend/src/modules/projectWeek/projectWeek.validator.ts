import { boolean, z } from "zod";

const isIntern = z.boolean();
const week = z.number();
const adminsComment = z.string();
const courseId = z.string();
const userId = z.string();
const projectId = z.string();


export const createProjectWeek = z.object({
  isIntern,
  week,
  adminsComment,
  courseId,
  userId,
  projectId
});

export const updateProjectWeek = {
  post: {
    body: z.object({
      isIntern,
      week,
      adminsComment,
      courseId,
      userId,
      projectId
    })
  }
}

export const projectWeekValidator = {
  createProjectWeek, updateProjectWeek
}