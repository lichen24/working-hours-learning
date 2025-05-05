import { Tr, Td, Text, Flex, Img } from "@chakra-ui/react"
import { useState, useEffect } from "react"
import { eventServices } from "../../../../services/API/event-some"
import { Event } from "@/types/event"
import EditIcon from "../../../../assets/admin-edit-icon.png"
import DeleteIcon from "../../../../assets/admin-delete-icon.png"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"
import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import localizedFormat from "dayjs/plugin/localizedFormat"
import { EditEventModal } from "./edit-event-modal"
import { DeleteEventModal } from "./delete-event-modal"
import { ViewEventModal } from "./view-event-modal"

dayjs.extend(utc)
dayjs.extend(localizedFormat)

interface Props {
  eventStatus: string
}

const formatTimeWithCustomMidnight = (dateString: string) => {
  const hour = dayjs.utc(dateString).hour()
  const formatted = dayjs.utc(dateString).format("h:mm A")
  return hour === 0 ? formatted.replace("12:", "00:") : formatted
}

export const EventTableContent = ({ eventStatus }: Props) => {
  const [events, setEvents] = useState<Event[]>([])
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [viewModalOpen, setViewModalOpen] = useState(false)

  const fetchEvents = async () => {
    try {
      const allEvents = await eventServices.getAllEvents()
      const currentDate = new Date()

      const filteredEvents = allEvents.filter((event) => {
        const eventStartDate = new Date(event.startDate)
        const eventEndDate = event.endDate ? new Date(event.endDate) : null

        if (eventStatus === "Upcoming Events") {
          return eventStartDate > currentDate
        } else if (eventStatus === "Past Events") {
          return eventEndDate
            ? eventEndDate < currentDate
            : eventStartDate < currentDate
        }
        return false
      })

      setEvents(filteredEvents)
    } catch (error) {
      console.error("Failed to fetch events:", error)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [eventStatus])

  // Open Edit Modal with selected event
  const handleEditClick = (event: Event) => {
    setSelectedEvent(event)
    setEditModalOpen(true)
  }
  // Open Delete Modal with selected event
  const handleDeleteClick = (event: Event) => {
    setSelectedEvent(event)
    setDeleteModalOpen(true)
  }

  // Open View Modal with selected event
  const handleViewClick = (event: Event) => {
    setSelectedEvent(event)
    setViewModalOpen(true)
  }

  return (
    <>
      {events.map((event, index) => {
        const isPastEvent = eventStatus === "Past Events"

        return (
          <Tr key={event.id}>
            <Td>{index + 1}</Td>
            <Td>{event.title}</Td>
            <Td>{event.eventTypeId}</Td>
            <Td>{event.description}</Td>
            <Td>
              {dayjs.utc(event.startDate).format("DD-MM-YYYY |")}{" "}
              {formatTimeWithCustomMidnight(event.startDate)}
            </Td>
            <Td>
              {event.endDate ? (
                <>
                  {dayjs.utc(event.endDate).format("DD-MM-YYYY |")}{" "}
                  {formatTimeWithCustomMidnight(event.endDate)}
                </>
              ) : (
                "Ongoing"
              )}
            </Td>
            <Td>
              {event.endDate
                ? `${Math.round(
                    (new Date(event.endDate).getTime() -
                      new Date(event.startDate).getTime()) /
                      (1000 * 60 * 60)
                  )} hours`
                : "Ongoing"}
            </Td>
            <Td>
              <Flex gap="10px">
                <Img
                  src={InspectIcon}
                  alt="Inspect event icon"
                  h="20px"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleViewClick(event)}
                />
                {!isPastEvent && (
                  <>
                    {/* Edit icon triggers Edit Modal */}
                    <Img
                      src={EditIcon}
                      alt="Edit event icon"
                      h="20px"
                      onClick={() => handleEditClick(event)}
                      style={{ cursor: "pointer" }}
                    />
                    {/* Delete icon triggers Delete Modal */}
                    <Img
                      src={DeleteIcon}
                      alt="Delete event icon"
                      h="20px"
                      onClick={() => handleDeleteClick(event)}
                      style={{ cursor: "pointer" }}
                    />
                  </>
                )}
              </Flex>
            </Td>
          </Tr>
        )
      })}

      {/* Render Edit Modal if opened */}
      {editModalOpen && selectedEvent && (
        <EditEventModal
          event={selectedEvent as Event}
          closeModal={setEditModalOpen}
          reloadEvents={fetchEvents}
        />
      )}

      {/* Render Delete Modal if opened */}
      {deleteModalOpen && selectedEvent && (
        <DeleteEventModal
          event={selectedEvent as Event}
          closeModal={setDeleteModalOpen}
          reloadEvents={fetchEvents}
        />
      )}
      {viewModalOpen && selectedEvent && (
        <ViewEventModal event={selectedEvent} closeModal={setViewModalOpen} />
      )}
    </>
  )
}
