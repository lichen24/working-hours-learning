import { Notification } from "@/types/notification"
import { API } from "../config"

const getNotifications = async (): Promise<Notification[]> => {
  const response = await API<Notification[]>("/api/v1/notifications")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch notifications.")
    })

  return response
}

export const notificationsServices = {
  getNotifications,
}
