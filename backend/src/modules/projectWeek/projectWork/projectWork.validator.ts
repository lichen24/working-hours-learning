import { z } from "zod";

const id = z.string();
const weekId = z.string();
const courseId = z.string();
const projectId = z.string();
const userId = z.string();
const remoteWork = z.boolean();
const workDescription = z.string();


export const createProjectWork = z.object({
  id,
  weekId,
  courseId,
  projectId,
  userId,
  remoteWork,
  workDescription,
});

export const updateProjectWork = z.object({
  body: z.object({
  id,
  weekId,
  courseId,
  projectId,
  userId,
  remoteWork,
  workDescription,
  }),
});

export const ProjectWorkValidator = {
  updateProjectWork,
  createProjectWork
}