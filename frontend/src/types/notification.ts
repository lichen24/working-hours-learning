export interface Notification {
  id: string
  title: string
  content: string
  isRead: boolean
  userId: string | null
  createdAt: Date
  updatedAt: Date
}

export interface NotificationCreate {
  title: string
  content: string
  userId?: string | undefined
}
