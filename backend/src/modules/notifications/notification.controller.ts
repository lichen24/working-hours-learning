import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { notificationService } from "./notification.service"
import { notificationValidator } from "./notification.validator"

/**
 * Function to create a new notification
 *
 * Responds with CREATED(201)
 */
const createNotification = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof notificationValidator.createNotificationValidation
  >["body"]

  await notificationService.createNotification(body)
  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to get notifications for the currently logged in user
 *
 * Responds with OK(200) and a json which has an array of notification objects
 */
const getNotificationForUser = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const notifications = await notificationService.getNotificationsByUserId({
    userId,
  })

  res.status(StatusCodes.OK).json(notifications)
}

export const notificationController = {
  createNotification,
  getNotificationForUser,
}
