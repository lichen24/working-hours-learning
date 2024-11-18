import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import cron from "node-cron"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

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

// Function to update all notifications of user
const updateAllNotifications = async (
  unique: Prisma.NotificationWhereInput
) => {
  return await client.notification.updateMany({
    where: { userId: unique.userId, isRead: false },
    data: { isRead: true },
  })
}

// Function to update a notification by its ID
const updateNotification = async (
  unique: Prisma.NotificationWhereUniqueInput
) => {
  const existingNotification = await client.notification.findUnique({
    where: unique,
  })

  if (!existingNotification) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Notification not found!")
  }

  await client.notification.update({
    where: unique,
    data: { isRead: true },
  })
}

//Function to delete notifications after 30 days
const deleteOldNotifications = async () => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)

  const weekAgo = new Date(date)
  weekAgo.setDate(date.getDate() - 30)
  await client.notification.deleteMany({
    where: { createdAt: { lt: weekAgo } },
  })
}

//Delete old notifications every day at 4
//Currently not active
cron.schedule("* * * * *", deleteOldNotifications, {
  timezone: "Europe/Helsinki",
})

// Function to delete a notification by its ID
const deleteNotificationById = async (
  unique: Prisma.NotificationWhereUniqueInput
) => {
  const existingNotification = await client.notification.findUnique({
    where: unique,
  })

  if (!existingNotification) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Notification not found!")
  }

  await client.notification.delete({ where: unique })
}

// Function to delete multiple notifications by title
const deleteMultipleNotifications = async (
  input: Prisma.NotificationWhereInput
) => {
  const existingNotification = await client.notification.findMany({
    where: { title: input.title },
  })
  if (existingNotification.length === 0) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Notification title not found!"
    )
  }
  await client.notification.deleteMany({
    where: { title: input.title },
  })
}

export const notificationService = {
  getGlobalNotifications,
  getNotificationsByUserId,
  createNotification,
  updateNotification,
  updateAllNotifications,
  deleteNotificationById,
  deleteMultipleNotifications,
}
