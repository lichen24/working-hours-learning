export interface Event {
  id: string
  title: string
  description: string
  eventTypeId: string
  location: string
  startDate: string
  endDate: string
  createdAt: string
  updatedAt: string
}

// Get rid of this and fix admin event pages
export enum EventType {
  BREAD_AND_GAMES = "BREAD-AND-GAMES",
  GUEST_LECTURE = "GUEST-LECTURE",
  TECH_CLUB = "TECH-CLUB",
  WORKSHOP = "WORKSHOP",
}
