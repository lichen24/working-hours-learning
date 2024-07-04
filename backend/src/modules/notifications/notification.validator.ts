import { z } from "zod"

const createNotificationValidation = z.object({
  body: z.object({
    title: z.string(),
    content: z.string(),
    userId: z.string().optional(),
  }),
})

export const notificationValidator = {
  createNotificationValidation,
}
