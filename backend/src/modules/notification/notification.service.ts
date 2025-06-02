import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import cron from "node-cron"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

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

const createNotification = async (input: Prisma.NotificationCreateInput) => {
  await client.notification.create({
    data: input,
  })
}

const updateAllNotifications = async (
  unique: Prisma.NotificationWhereInput
) => {
  return await client.notification.updateMany({
    where: { userId: unique.userId, isRead: false },
    data: { isRead: true },
  })
}

const updateNotification = async (
  unique: Prisma.NotificationWhereUniqueInput
) => {
  const existingNotification = await client.notification.findUnique({
    where: unique,
  })

  if (!existingNotification) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Notification not found")
  }

  await client.notification.update({
    where: unique,
    data: { isRead: true },
  })
}

const deleteOldNotifications = async () => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)

  const weekAgo = new Date(date)
  weekAgo.setDate(date.getDate() - 30)

  await client.notification.deleteMany({
    where: { createdAt: { lt: weekAgo } },
  })
}

// TODO: implement this
// Delete old notifications every day at 4
// Currently not active
cron.schedule("* * * * *", deleteOldNotifications, {
  timezone: "Europe/Helsinki",
})

const deleteNotificationById = async (
  unique: Prisma.NotificationWhereUniqueInput
) => {
  const existingNotification = await client.notification.findUnique({
    where: unique,
  })

  if (!existingNotification) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Notification not found")
  }

  await client.notification.delete({ where: unique })
}

const deleteMultipleNotifications = async (
  input: Prisma.NotificationWhereInput
) => {
  const existingNotification = await client.notification.findMany({
    where: { title: input.title },
  })

  if (!existingNotification.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Notification not found")
  }

  await client.notification.deleteMany({
    where: { title: input.title },
  })
}

export const notificationService = {
  getNotificationsByUserId,
  createNotification,
  updateNotification,
  updateAllNotifications,
  deleteNotificationById,
  deleteMultipleNotifications,
}
