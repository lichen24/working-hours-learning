import { Request, Response } from 'express'
import { StatusCodes } from 'http-status-codes'
import { z } from 'zod'
import { notificationService } from './notification.service'
import { notificationValidator } from './notification.validator'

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
  >['body']

  await notificationService.createNotification(body)
  res.sendStatus(StatusCodes.CREATED)
}

// Function to update all notifications of user
const updateAllNotifications = async (req: Request, res: Response) => {
  await notificationService.updateAllNotifications({ userId: req.user!.userId })
  res.sendStatus(StatusCodes.OK)
}

// Function to update a notification by its ID
const updateNotification = async (req: Request, res: Response) => {
  const { notificationId } = req.params as z.infer<
    typeof notificationValidator.getNotificationValidator
  >['params']
  const userId = req.user!.userId
  await notificationService.updateNotification({ id: notificationId, userId })
  res.sendStatus(StatusCodes.OK)
}

// Function to delete a notification by its ID
const deleteNotification = async (req: Request, res: Response) => {
  const { notificationId } = req.params as z.infer<
    typeof notificationValidator.getNotificationValidator
  >['params']
  await notificationService.deleteNotificationById({ id: notificationId })
  res.sendStatus(StatusCodes.OK)
}

//Function to delete multiple notifications by title
const deleteMultipleNotifications = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof notificationValidator.removeMultipleNotificationsValidator
  >['body']

  await notificationService.deleteMultipleNotifications(body)
  res.sendStatus(StatusCodes.OK)
}

export const notificationController = {
  getNotificationForUser,
  createNotification,
  updateNotification,
  updateAllNotifications,
  deleteNotification,
  deleteMultipleNotifications,
}
