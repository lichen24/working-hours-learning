export interface EventCreatePayload {
  title: string
  description: string
  eventTypeId: string
  location: string
  startDate: Date
  endDate?: Date
}

export interface EventTypeCreatePayload {
  name: string
  image?: string
}

export interface EventUpdatePayload {
  title: string
  description: string
  eventTypeId: string
  location: string
  startDate: Date
  endDate: Date
}
