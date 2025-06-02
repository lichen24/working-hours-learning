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

const updateNotificationValidator = z.object({
  params: z.object({
    notificationId: z.string(),
  }),
})

const removeMultipleNotificationsValidator = z.object({
  body: z.object({
    title: z.string(),
  }),
})

const deleteNotificationValidator = z.object({
  params: z.object({
    notificationId: z.string(),
  }),
})

export const notificationValidator = {
  getNotificationValidator,
  updateNotificationValidator,
  createNotificationValidator,
  removeMultipleNotificationsValidator,
  deleteNotificationValidator,
}
