export interface Event {
  id: string
  title: string
  description: string
  eventTypeId: string
  location: string | null
  startDate: Date
  endDate: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface EventType {
  id: string
  name: string
  image: string | null
}
