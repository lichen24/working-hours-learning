export interface Notification {
  title: string
  content: string
  userId: string | null
  id: string
  isRead: boolean
  createdAt: Date
  updatedAt: Date
}
