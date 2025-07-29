import { toastBaseConfig } from "@/config/toast"
import { useAuth } from "@/hooks/use-auth"
import { eventAPI } from "@/services/API/event"
import { EventType } from "@/types/event/response"
import { displayErrorToast } from "@/utils/toast-manager"
import { useToast } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export const useCreateEventModal = () => {
  const toast = useToast()
  const { user } = useAuth()

  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    eventTypeId: "",
    location: "",
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
    image: null as File | null,
  })
  const [locations, setLocations] = useState<string[]>([])
  const [events, setEvents] = useState<EventType[]>([])
  const [selectedEvent, setSelectedEvent] = useState<EventType>()

  useEffect(() => {
    const loadData = async () => {
      try {
        const eventResponse = await eventAPI.getAll()
        const eventTypes = await eventAPI.getAllTypes()
        setEvents(eventTypes)
        const events = eventResponse.data
        const uniqueLocations = Array.from(
          new Set(
            events.map(({ location }) => location).filter((loc) => loc != null)
          )
        )
        setLocations(uniqueLocations)
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load events, please refresh the page to try again",
        })
      }
    }

    if (user) loadData()
  }, [])

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target
    if (name == "eventTypeId") {
      setSelectedEvent(events.find((listed_event) => listed_event.id == value))
    } else {
      setEventData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const combineDateAndTime = (dateStr: string, timeStr: string) => {
    const [year, month, day] = dateStr.split("-").map(Number)
    const [hour, minute] = timeStr.split(":").map(Number)

    // Construct a Date in *local time* (no UTC shifting)
    return new Date(year, month - 1, day, hour, minute)
  }

  const handleSubmit = async (closeModal: (value: boolean) => void) => {
    try {
      const formattedData = {
        title: eventData.title,
        description: eventData.description,
        eventTypeId: selectedEvent?.id as string,
        location: eventData.location,
        startDate: combineDateAndTime(eventData.startDate, eventData.startTime),
        endDate: combineDateAndTime(eventData.endDate, eventData.endTime),
        image: eventData.image,
      }

      await eventAPI.create(formattedData)

      closeModal(false)

      toast({
        ...toastBaseConfig.success,
        title: "Event created",
        description: "The event has been created successfully",
      })
    } catch (error) {
      displayErrorToast(error, null)
    }
  }

  return {
    eventData,
    setEventData,
    locations,
    events,
    selectedEvent,
    handleChange,
    handleSubmit,
  }
}
export const modalStyles = {
  input: {
    bg: "#F5F7FA",
    borderRadius: "150px",
    color: "#000000",
    h: "52px",
  },
  inputFullWidth: {
    w: "612px",
  },
  textarea: {
    bg: "#F5F7FA",
    borderRadius: "16px",
    w: "612px",
  },
  dateInput: {
    w: "178px",
    h: "52px",
    bg: "#F5F7FA",
    borderRadius: "150px",
  },
  timeInput: {
    w: "179px",
    h: "52px",
    bg: "#F5F7FA",
    borderRadius: "150px",
  },
  select: {
    bg: "#F5F7FA",
    borderRadius: "150px",
    w: "239px",
    h: "52.13px",
  },
  locationInput: {
    bg: "#F5F7FA",
    borderRadius: "150px",
    w: "254px",
    h: "52px",
  },
  header: {
    fontSize: "14px",
    fontWeight: "500",
  },
}
