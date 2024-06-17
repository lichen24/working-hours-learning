import { Request, Response } from "express"
import { notificationService } from "./notification.service"

const getNotificationForUser = async (req: Request, res: Response) => {
  const notifications = await notificationService.getNotificationsByUserId(
    req.user!.userId
  )

  return notifications
}

export const notificationController = {
  getNotificationForUser,
}
