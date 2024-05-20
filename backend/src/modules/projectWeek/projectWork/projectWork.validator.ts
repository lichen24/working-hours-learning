import { z } from "zod";

const id = z.coerce.string();
const weekId = z.coerce.string();
const courseId = z.coerce.string();
const projectId = z.coerce.string();
const userId = z.coerce.string();
const remoteWork = z.coerce.boolean();
const workDescription = z.coerce.string();
const date = z.coerce.string();
const startTime = z.coerce.string();
const endTime = z.coerce.string();

//Date must be in format 0000-00-00T00:00:00.000Z
export const createProjectWork = z.object({
  id,
  weekId,
  courseId,
  projectId,
  userId,
  remoteWork,
  workDescription,
  date, //DB WILL CREATE THIS IF MISSING
  startTime, //DB WILL CREATE THIS IF MISSING
  endTime, //DB WILL CREATE THIS IF MISSING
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
    date,
    startTime,
    endTime,
  }),
});

export const ProjectWorkValidator = {
  updateProjectWork,
  createProjectWork,
};
