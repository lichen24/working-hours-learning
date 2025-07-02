import { useAuth } from "@/hooks/use-auth"
import { eventAPI } from "@/services/API/event"
import { Event } from "@/types/event/response"
import { displayErrorToast } from "@/utils/toast-manager"
import { Flex, Img, Td, Tr } from "@chakra-ui/react"
import dayjs from "dayjs"
import localizedFormat from "dayjs/plugin/localizedFormat"
import utc from "dayjs/plugin/utc"
import { useEffect, useState } from "react"
import DeleteIcon from "../../../../assets/admin-delete-icon.png"
import EditIcon from "../../../../assets/admin-edit-icon.png"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"
import { DeleteEventModal } from "./delete-event-modal"
import { EditEventModal } from "./edit-event-modal"
import { ViewEventModal } from "./view-event-modal"

dayjs.extend(utc)
dayjs.extend(localizedFormat)

interface Props {
  eventStatus: string
}

const formatTimeWithCustomMidnight = (dateString: Date) => {
  const hour = dayjs.utc(dateString).hour()
  const formatted = dayjs.utc(dateString).format("HH:mm")
  return hour === 0 ? formatted.replace("12:", "00:") : formatted
}

export const EventTableContent = ({ eventStatus }: Props) => {
  const { user } = useAuth()
  const [events, setEvents] = useState<Event[]>([])
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [viewModalOpen, setViewModalOpen] = useState(false)

  const fetchEvents = async () => {
    try {
      const events = await eventAPI.getAll()
      const currentDate = new Date()

      const filteredEvents = events.filter((event) => {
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
      displayErrorToast(error, null, {
        title: "Something went wrong",
        description:
          "Failed to load events, please refresh the page to try again",
      })
    }
  }

  useEffect(() => {
    if (user) fetchEvents()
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
          event={selectedEvent}
          closeModal={setEditModalOpen}
          reloadEvents={fetchEvents}
        />
      )}

      {/* Render Delete Modal if opened */}
      {deleteModalOpen && selectedEvent && (
        <DeleteEventModal
          event={selectedEvent}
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
