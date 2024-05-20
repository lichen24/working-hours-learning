import { z } from "zod";

const id = z.string();
const weekId = z.string();
const courseId = z.string();
const projectId = z.string();
const userId = z.string();
const remoteWork = z.boolean();
const workDescription = z.string();
const date = z.string();
const startTime = z.string();
const endTime = z.string();
const sent = z.boolean();

//Date must be in format 0000-00-00T00:00:00.000Z
export const createProjectWork = z.object({
  body: z.object ({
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
  })
});

export const sentProjectWork = z.object({
  body: z.object({
    sent: z.boolean(),
  })
})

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
  sentProjectWork,
};
