import { z } from "zod";

const id = z.coerce.string();
const weekId = z.coerce.string();
const courseId = z.coerce.string();
const projectId = z.coerce.string();
const userId = z.coerce.string();
const remoteWork = z.coerce.boolean();
const workDescription = z.coerce.string();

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
  createProjectWork,
};
