import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { notificationService } from "./notification.service"
import { notificationValidator } from "./notification.validator"

const getNotificationsForUser = async (req: Request, res: Response) => {
  const notifications = await notificationService.getNotificationsByUserId({
    userId: req.user!.userId,
  })

  res.status(StatusCodes.OK).json(notifications)
}

const createNotification = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof notificationValidator.createNotificationValidator
  >["body"]

  await notificationService.createNotification(body)

  res.sendStatus(StatusCodes.CREATED)
}

const updateAllNotifications = async (req: Request, res: Response) => {
  await notificationService.updateAllNotifications({ userId: req.user!.userId })
  res.sendStatus(StatusCodes.NO_CONTENT)
}

const updateNotificationById = async (req: Request, res: Response) => {
  const { notificationId } = req.params as z.infer<
    typeof notificationValidator.getNotificationValidator
  >["params"]

  const userId = req.user!.userId
  await notificationService.updateNotification({ id: notificationId, userId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteNotificationById = async (req: Request, res: Response) => {
  const { notificationId } = req.params as z.infer<
    typeof notificationValidator.getNotificationValidator
  >["params"]

  await notificationService.deleteNotificationById({ id: notificationId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteMultipleNotifications = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof notificationValidator.removeMultipleNotificationsValidator
  >["body"]

  await notificationService.deleteMultipleNotifications(body)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const notificationController = {
  getNotificationsForUser,
  createNotification,
  updateNotificationById,
  updateAllNotifications,
  deleteNotificationById,
  deleteMultipleNotifications,
}
