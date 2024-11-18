import { z } from "zod"

const getNotificationValidator = z.object({
  params: z.object({
    notificationId: z.string(),
  }),
})

const createNotificationValidator = z.object({
  body: z.object({
    title: z.string(),
    content: z.string(),
    userId: z.string().optional(),
  }),
})

const removeMultipleNotificationsValidator = z.object({
  body: z.object({
    title: z.string(),
  }),
})

export const notificationValidator = {
  getNotificationValidator,
  createNotificationValidator,
  removeMultipleNotificationsValidator,
}
