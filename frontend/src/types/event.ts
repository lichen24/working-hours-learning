export interface Event {
  id: string
  title: string
  description: string
  eventTypeId: EventType
  location: string
  startDate: string
  endDate: string
  createdAt: string
  updatedAt: string
}

export enum EventType {
  BREAD_AND_GAMES = "BREAD-AND-GAMES",
  GUEST_LECTURE = "GUEST-LECTURE",
  TECH_CLUB = "TECH-CLUB",
  WORKSHOP = "WORKSHOP",
}
