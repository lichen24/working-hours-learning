import { z } from "zod"

const createNotificationValidator = z.object({
  body: z.object({
    title: z.string(),
    content: z.string(),
    userId: z.string().optional(),
  }),
})

export const notificationValidator = {
  createNotificationValidator,
}
