import { useState, useEffect } from "react"
import { eventServices } from "@/services/API/event-some"
import { EventType } from "@/types/event"

export const useCreateEventModal = () => {
  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    eventTypeId: "" as EventType | "",
    location: "",
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
    image: null as File | null,
  })

  const [locations, setLocations] = useState<string[]>([])
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target
    setEventData((prev) => ({ ...prev, [name]: value }))
  }

  const getISOStringWithTimezone = (date: string, time: string) => {
    const local = new Date(`${date}T${time}`)
    const tzOffset = local.getTimezoneOffset()
    local.setMinutes(local.getMinutes() - tzOffset)
    return local.toISOString()
  }

  const handleSubmit = async (
    closeModal: (value: boolean) => void
  ): Promise<boolean> => {
    try {
      const formattedData = {
        title: eventData.title,
        description: eventData.description,
        eventTypeId: eventData.eventTypeId as EventType,
        location: eventData.location,
        startDate: getISOStringWithTimezone(
          eventData.startDate,
          eventData.startTime
        ),
        endDate: getISOStringWithTimezone(eventData.endDate, eventData.endTime),
        image: eventData.image,
      }

      await eventServices.createEvent(formattedData)
      setSuccessMessage("Event created successfully!")
      setErrorMessage("")
      setTimeout(() => closeModal(false), 5000)
      return true
    } catch (error: any) {
      console.error(" Failed to create event:", error)
      setErrorMessage(error.message || "Failed to create event.")
      setSuccessMessage("")
      return false
    }
  }

  // get available location
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventServices.getAllEvents()
        const uniqueLocations = Array.from(
          new Set(response.map((e: any) => e.location))
        )
        setLocations(uniqueLocations)
      } catch (error) {
        console.error("Failed to fetch events for locations:", error)
      }
    }

    fetchEvents()
  }, [])

  return {
    eventData,
    setEventData,
    locations,
    successMessage,
    errorMessage,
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
