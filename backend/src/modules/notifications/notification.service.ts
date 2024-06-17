import { Prisma } from "@prisma/client"
import client from "../../db/prisma"

/**
 * Get notification meant for the user only, or notifications meant for all users
 */
const getNotificationsByUserId = async (userId: string) => {
  const personalNotifications = await client.notification.findMany({
    where: { OR: [{ userId }, { userId: null }] },
  })

  await client.notification.updateMany({
    where: { userId, isRead: false },
    data: { isRead: true },
  })

  const globalNotifications = await client.notification.findMany({
    where: { userId: null },
  })

  return [...globalNotifications, ...personalNotifications]
}

/**
 * Get notification meant for all users
 */
const getGlobalNotifications = async () => {
  return await client.notification.findMany({
    where: { userId: null },
  })
}

/**
 * Use this to create a new notification for a user
 */
const createNotification = async (input: Prisma.NotificationCreateInput) => {
  await client.notification.create({
    data: input,
  })
}

export const notificationService = {
  getNotificationsByUserId,
  getGlobalNotifications,
  createNotification,
}
