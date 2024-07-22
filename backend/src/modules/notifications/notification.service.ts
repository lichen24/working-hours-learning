import { Prisma } from "@prisma/client"
import client from "../../db/prisma"

// Function to get notifications meant for all users
const getGlobalNotifications = async () => {
  return await client.notification.findMany({
    where: { userId: null },
  })
}

// Function to get all notifications for currently logged-in user including personal and global notifications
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

// Function to create a new notification
const createNotification = async (input: Prisma.NotificationCreateInput) => {
  await client.notification.create({
    data: input,
  })
}

export const notificationService = {
  getGlobalNotifications,
  getNotificationsByUserId,
  createNotification,
}
