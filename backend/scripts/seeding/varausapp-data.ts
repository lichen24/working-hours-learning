import { ReservableType } from "@prisma/client"

const itemNames = [
  "Android Phone",
  "iPhone",
  "iPad",
  "Jabra",
  "Jabra 2",
  "Apple Workstation",
  "Microphone Lark M2",
]

const meetingspaceNames = ["Red couches", "Blue couches"]

export const generateReservables = () => {
  const items = Array.from({ length: itemNames.length }).map((val, index) => {
    return {
      name: `${itemNames[index]}`,
      location: "theFirma",
      type: ReservableType.Item,
    }
  })

  const computers = Array.from({ length: 25 }).map((val, index) => {
    return {
      name: `Computer ${index + 1}`,
      location: `Computer ${index + 1}`,
      type: ReservableType.Computer,
    }
  })

  const meetingspaces = Array.from({ length: meetingspaceNames.length }).map(
    (val, index) => {
      return {
        name: `${meetingspaceNames[index]}`,
        location: "theFirma",
        type: ReservableType.MeetingSpace,
      }
    }
  )

  return [...items, ...computers, ...meetingspaces]
}
