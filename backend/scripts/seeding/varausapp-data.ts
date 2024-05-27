import { ReservableType } from "@prisma/client"

export const generateReservables = () => {
  const items = Array.from({ length: 5 }).map((val, index) => {
    return {
      name: `Item ${index}`,
      location: "theFirma",
      type: ReservableType.Item,
    }
  })

  const computers = Array.from({ length: 30 }).map((val, index) => {
    return {
      name: `Computer ${index}`,
      location: `Computer ${index}`,
      type: ReservableType.Computer,
    }
  })

  const meetingspaces = Array.from({ length: 3 }).map((val, index) => {
    return {
      name: `Meeting Space ${index}`,
      location: "theFirma",
      type: ReservableType.MeetingSpace,
    }
  })

  return [...items, ...computers, ...meetingspaces]
}
