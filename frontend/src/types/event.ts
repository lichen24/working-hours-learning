export interface Event {
  id: string
  title: string
  description: string
  type: EventType
  location: string
  startDate: string
  endDate: string
  createdAt: string
  updatedAt: string
}

export enum EventType {
  BREAD_AND_GAMES = "BREAD_AND_GAMES",
  GUEST_LECTURE = "GUEST_LECTURE",
  TECH_CLUB = "TECH_CLUB",
  WORKSHOP = "WORKSHOP",
}
