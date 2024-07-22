import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { notificationService } from "./notification.service"
import { notificationValidator } from "./notification.validator"

// Function to get notifications for the currently logged in user
const getNotificationForUser = async (req: Request, res: Response) => {
  const notifications = await notificationService.getNotificationsByUserId({
    userId: req.user!.userId,
  })

  res.status(StatusCodes.OK).json(notifications)
}

// Function to create a new notification
const createNotification = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof notificationValidator.createNotificationValidator
  >["body"]

  await notificationService.createNotification(body)
  res.sendStatus(StatusCodes.CREATED)
}

export const notificationController = {
  getNotificationForUser,
  createNotification,
}
