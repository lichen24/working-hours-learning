import { z } from "zod"

const isIntern = z.boolean()
const adminsComment = z.string()
const courseId = z.string()
const userId = z.string()
const weekId = z.string()
const sent = z.boolean()
const accepted = z.boolean()

// @param createProjectWeek is oviusly create the db entry needs user, course and project to exist
export const createProjectWeek = z.object({
  body: z.object({
    isIntern,
    courseId,
  }),
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
})

export const deleteProjectWeek = z.object({
  body: z.object({
    weekId,
  }),
})

// @param updateProjectWeek is planned to be only used by admind to verify week and cancel sent for example
export const updateProjectWeek = z.object({
  body: z.object({
    sent,
    adminsComment,
    accepted,
    weekId,
  }),
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
})

// sent sends the current week and all projectwork under it
export const sentProjectWeek = z.object({
  body: z.object({
    sent,
    weekId,
  }),
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
})

export const getWeekUser = z.object({
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
})

export const getFullCourse = z.object({
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
  body: z.object({
    courseId,
  }),
})

export const projectWeekValidator = {
  createProjectWeek,
  updateProjectWeek,
  sentProjectWeek,
  getWeekUser,
  getFullCourse,
  deleteProjectWeek,
}
