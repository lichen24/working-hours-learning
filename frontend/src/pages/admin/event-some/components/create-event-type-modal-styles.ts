import { toastBaseConfig } from "@/config/toast"
import { useAuth } from "@/hooks/use-auth"
import { eventAPI } from "@/services/API/event"
import { EventType } from "@/types/event/response"
import { displayErrorToast } from "@/utils/toast-manager"
import { useToast } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export const useCreateEventTypeModal = () => {
  const toast = useToast()
  const { user } = useAuth()

  const [eventTypeData, setEventTypeData] = useState({
    name: "",
    image: null as File | null,
  })
  const [events, setEvents] = useState<EventType[]>([])

  useEffect(() => {
    const loadData = async () => {
      try {
        const eventTypes = await eventAPI.getAllTypes()
        setEvents(eventTypes)
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load event types, please refresh the page to try again",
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
    setEventTypeData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (closeModal: (value: boolean) => void) => {
    try {
      await eventAPI.createType({ name: eventTypeData.name })
      closeModal(false)

      toast({
        ...toastBaseConfig.success,
        title: "Event Type created",
        description: "The event type has been created successfully",
      })
    } catch (error) {
      displayErrorToast(error, null)
    }
  }

  return {
    eventTypeData,
    setEventTypeData,
    events,
    handleSubmit,
    handleChange,
  }
}
export const modalStyles = {
  input: {
    bg: "#F5F7FA",
    borderRadius: "150px",
    color: "#000000",
  },
  header: {
    fontSize: "14px",
    fontWeight: "500",
  },
}
