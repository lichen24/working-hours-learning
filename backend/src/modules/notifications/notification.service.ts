import { Prisma } from "@prisma/client"
import client from "../../db/prisma"

/**
 * Use this to create a new notification for a user
 */
const createNotification = async (input: Prisma.NotificationCreateInput) => {
  await client.notification.create({
    data: input,
  })
}

/**
 * Function to get notifications meant for all users
 *
 * Returns an array of notification objects
 */
const getGlobalNotifications = async () => {
  return await client.notification.findMany({
    where: { userId: null },
  })
}

/**
 * Function to get all notifications for currently logged-in user including personal and global notifications
 *
 * @returns - An array which has an array of global notification objects and an array of personal notification objects
 */
const getNotificationsByUserId = async (
  unique: Prisma.NotificationWhereInput
) => {
  const personalNotifications = await client.notification.findMany({
    where: unique,
  })

  await client.notification.updateMany({
    where: { userId: unique.userId, isRead: false },
    data: { isRead: true },
  })

  const globalNotifications = await client.notification.findMany({
    where: { userId: null },
  })

  return [...globalNotifications, ...personalNotifications]
}

export const notificationService = {
  createNotification,
  getGlobalNotifications,
  getNotificationsByUserId,
}
