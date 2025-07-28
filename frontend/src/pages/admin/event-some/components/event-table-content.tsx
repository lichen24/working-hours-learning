import { Event } from "@/types/event/response"
import { Flex, Img, Td, Tr } from "@chakra-ui/react"
import dayjs from "dayjs"
import localizedFormat from "dayjs/plugin/localizedFormat"
import utc from "dayjs/plugin/utc"
import { useState } from "react"
import DeleteIcon from "../../../../assets/admin-delete-icon.png"
import EditIcon from "../../../../assets/admin-edit-icon.png"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"
import { DeleteEventModal } from "./delete-event-modal"
import { EditEventModal } from "./edit-event-modal"
import { ViewEventModal } from "./view-event-modal"
import { PaginationFilter } from "@/types/pagination/response.ts"
import { EventStatus } from "@/types/event/enums.ts"

dayjs.extend(utc)
dayjs.extend(localizedFormat)

interface Props {
  filter: PaginationFilter
  events: Event[]
  fetchEvents: () => void
}

const formatTimeWithCustomMidnight = (dateString: Date) => {
  const hour = dayjs(dateString).hour()
  const formatted = dayjs(dateString).format("HH:mm")
  return hour === 0 ? formatted.replace("12:", "00:") : formatted
}

export const EventTableContent = ({ filter, events, fetchEvents }: Props) => {
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [viewModalOpen, setViewModalOpen] = useState(false)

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
        const isPastEvent = filter.status === EventStatus.PAST

        return (
          <Tr key={event.id}>
            <Td>{index + 1}</Td>
            <Td>{event.title}</Td>
            <Td>{event.eventType.name}</Td>
            <Td>{event.description}</Td>
            <Td>
              {dayjs(event.startDate).format("DD-MM-YYYY |")}{" "}
              {formatTimeWithCustomMidnight(event.startDate)}
            </Td>
            <Td>
              {event.endDate ? (
                <>
                  {dayjs(event.endDate).format("DD-MM-YYYY |")}{" "}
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
