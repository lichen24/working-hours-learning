import LocationIcon from "@/assets/admin-location-icon.png"
import { eventAPI } from "@/services/API/event"
import { EventType } from "@/types/event/enums"
import { Event } from "@/types/event/response"
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Text as ChakraText,
  Divider,
  Flex,
  Heading,
  Img,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  Text,
  Textarea,
} from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { modalStyles as styles } from "./create-event-modal-styles"
import { CustomFileUpload } from "./custom-image-upload"

interface Props {
  event: Event
  closeModal: (value: boolean) => void
  reloadEvents: () => void
}

export const EditEventModal = ({ event, closeModal, reloadEvents }: Props) => {
  const [eventData, setEventData] = useState({
    title: event.title,
    description: event.description,
    eventTypeId: event.eventTypeId,
    location: event.location,
    startDate: event.startDate.toString().slice(0, 10),
    startTime: event.startDate.toString().slice(11, 16),
    endDate: event.endDate?.toString()?.slice(0, 10) || "",
    endTime: event.endDate?.toString()?.slice(11, 16) || "",
    image: null as File | null,
  })

  const [locations, setLocations] = useState<string[]>([])
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const [confirmOpen, setConfirmOpen] = useState(false)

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
    return local
  }

  const handleSubmit = () => {
    setConfirmOpen(true)
  }

  const handleConfirmSubmit = async () => {
    try {
      const formattedData = {
        title: eventData.title,
        description: eventData.description,
        eventTypeId: eventData.eventTypeId,
        location: eventData.location ?? "",
        startDate: getISOStringWithTimezone(
          eventData.startDate,
          eventData.startTime
        ),
        endDate: getISOStringWithTimezone(eventData.endDate, eventData.endTime),
        image: eventData.image,
      }

      await eventAPI.updateById(event.id, formattedData)
      setSuccessMessage("Event updated successfully!")
      setErrorMessage("")
      reloadEvents()
      setTimeout(() => closeModal(false), 3000)
    } catch (error: any) {
      console.error("Failed to update event:", error)
      setErrorMessage(error.message || "Failed to update event.")
      setSuccessMessage("")
    } finally {
      setConfirmOpen(false)
    }
  }

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventAPI.getAll()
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

  return (
    <>
      <Modal isOpen={true} onClose={() => closeModal(false)} size="xl">
        <ModalOverlay bg="blackAlpha.600" />
        <ModalContent borderRadius="none" maxW="700px" p="20px">
          <ModalHeader mt="20px">
            <ModalCloseButton />
            <Heading fontSize="30px">Edit Event</Heading>
            <Divider my="15px" />
          </ModalHeader>

          <ModalBody>
            {(errorMessage || successMessage) && (
              <Box mb={4}>
                <Alert status={errorMessage ? "error" : "success"}>
                  <AlertIcon />
                  {errorMessage || successMessage}
                </Alert>
              </Box>
            )}

            {["title", "description"].map((field) => (
              <Box mb="15px" key={field}>
                <Text {...styles.header}>
                  {field === "title" ? "Title" : "Event Description"}
                  <Text as="span" color="red">
                    *
                  </Text>
                </Text>
                {field === "description" ? (
                  <Textarea
                    placeholder={`Enter ${field}`}
                    _placeholder={{ color: "#AEB4BD" }}
                    name={field}
                    value={(eventData as any)[field]}
                    onChange={handleChange}
                    {...styles.textarea}
                  />
                ) : (
                  <Input
                    placeholder={`Enter ${field}`}
                    _placeholder={{ color: "#AEB4BD" }}
                    name={field}
                    value={(eventData as any)[field]}
                    onChange={handleChange}
                    {...styles.input}
                    {...styles.inputFullWidth}
                  />
                )}
              </Box>
            ))}

            <Flex gap="10px" mb="15px">
              <Box w="48%">
                <Text {...styles.header}>
                  Event Type
                  <Text as="span" color="red">
                    *
                  </Text>
                </Text>
                <Select
                  name="eventTypeId"
                  value={eventData.eventTypeId}
                  onChange={handleChange}
                  {...styles.select}
                  color={eventData.eventTypeId ? "#000000" : "#AEB4BD"}
                >
                  <option value="">Select Event Type</option>
                  {Object.values(EventType).map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </Select>
              </Box>

              <Box w="50%" ml="-18px">
                <Text {...styles.header}>Image</Text>
                <CustomFileUpload
                  onFileChange={(file) =>
                    setEventData((prev) => ({ ...prev, image: file }))
                  }
                />
              </Box>
            </Flex>

            {["start", "end"].map((prefix) => (
              <Flex key={prefix} gap="10px" mb="15px">
                <Box w="50%">
                  <Text {...styles.header}>
                    {prefix.charAt(0).toUpperCase() + prefix.slice(1)} Date
                    <Text as="span" color="red">
                      *
                    </Text>
                  </Text>
                  <Input
                    type="date"
                    name={`${prefix}Date`}
                    value={(eventData as any)[`${prefix}Date`]}
                    onChange={handleChange}
                    {...styles.dateInput}
                    color={eventData.startDate ? "#000000" : "#AEB4BD"}
                  />
                </Box>
                <Box w="50%" ml="-106px">
                  <Text {...styles.header}>
                    {prefix.charAt(0).toUpperCase() + prefix.slice(1)} Time
                    <Text as="span" color="red">
                      *
                    </Text>
                  </Text>
                  <Input
                    type="time"
                    name={`${prefix}Time`}
                    value={(eventData as any)[`${prefix}Time`]}
                    onChange={handleChange}
                    {...styles.timeInput}
                    color={eventData.startTime ? "#000000" : "#AEB4BD"}
                  />
                </Box>
              </Flex>
            ))}

            <Box>
              <Text {...styles.header}>
                Location
                <Text as="span" color="red">
                  *
                </Text>
              </Text>
              <Box position="relative" w="254px">
                <Input
                  list="location-options"
                  placeholder="Enter Event Location"
                  name="location"
                  value={eventData.location ?? ""}
                  onChange={handleChange}
                  {...styles.locationInput}
                  pr="40px"
                  color={eventData.location ? "#000000" : "#AEB4BD"}
                  sx={{
                    "&::-webkit-calendar-picker-indicator": {
                      opacity: 0,
                    },
                  }}
                />
                <Img
                  src={LocationIcon}
                  alt="Location Icon"
                  position="absolute"
                  right="12px"
                  top="50%"
                  transform="translateY(-50%)"
                  w="20px"
                  h="20px"
                  pointerEvents="none"
                />
              </Box>
              <datalist id="location-options">
                {locations.map((loc) => (
                  <option key={loc} value={loc} />
                ))}
              </datalist>
            </Box>
          </ModalBody>

          <ModalFooter justifyContent="center" flexDirection="column">
            <Divider />
            <Box mt="10px">
              <Button w="120px" h="48px" onClick={handleSubmit}>
                Save
              </Button>
              <Button
                w="120px"
                h="48px"
                variant="white"
                onClick={() => closeModal(false)}
              >
                Cancel
              </Button>
            </Box>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Confirmation Modal */}
      {confirmOpen && (
        <Modal isOpen={true} onClose={() => setConfirmOpen(false)} isCentered>
          <ModalOverlay />
          <ModalContent borderRadius="none" p={6} maxW="680px" h="320px">
            <ModalHeader
              textAlign="center"
              fontSize="30px"
              color="#6473FF"
              fontWeight="800"
            >
              Change Event
            </ModalHeader>
            <ModalCloseButton />
            <Divider />
            <ModalBody
              textAlign="center"
              display="flex"
              alignItems="center"
              justifyContent="center"
              flex="1"
            >
              <ChakraText fontSize="24px" fontWeight="400">
                Are you sure, you want to{" "}
                <span style={{ color: "#6473FF", fontWeight: "bold" }}>
                  Change{" "}
                </span>{" "}
                this event details?
              </ChakraText>
            </ModalBody>
            <ModalFooter justifyContent="center" flexDirection="column">
              <Divider />
              <Box mt="10px">
                <Button w="120px" h="48px" onClick={handleConfirmSubmit}>
                  Save
                </Button>
                <Button
                  w="120px"
                  h="48px"
                  variant="white"
                  onClick={() => setConfirmOpen(false)}
                >
                  Cancel
                </Button>
              </Box>
            </ModalFooter>
          </ModalContent>
        </Modal>
      )}
    </>
  )
}
