import { AdminTable } from "../../components/admin-table"
import { useState } from "react"
import { EventTableContent } from "./event-table-content"
import { TableControls } from "./event-table-controls"

export const EventTable = () => {
  const [eventStatus, setEventStatus] = useState("Upcoming Events")

  // Table headers
  const headers = [
    { title: "No", icon: true },
    { title: "Title", icon: true },
    { title: "Type", icon: true },
    { title: "Description" },
    { title: "Start Time" },
    { title: "End Time" },
    { title: "Total Hours" },
    { title: "Action" },
  ]

  return (
    <AdminTable
      headers={headers}
      contents={<EventTableContent eventStatus={eventStatus} />}
      controls={
        <TableControls
          eventStatus={eventStatus}
          setEventStatus={setEventStatus}
        />
      }
    />
  )
}
