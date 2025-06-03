import {
  Heading,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  Button,
  Divider,
  Box,
  Flex,
  Select,
  Input,
  Text,
  Textarea,
  Alert,
  AlertIcon,
  Img,
} from "@chakra-ui/react"
import { CustomFileUpload } from "./custom-image-upload"
import LocationIcon from "@/assets/admin-location-icon.png"

import {
  useCreateEventModal,
  modalStyles as styles,
} from "./create-event-modal-styles"
import { EventType } from "@/types/event/enums"

interface Props {
  closeModal: (value: boolean) => void
  reloadEvents: () => void
}

export const CreateEventModal = ({ closeModal, reloadEvents }: Props) => {
  const {
    eventData,
    setEventData,
    locations,
    successMessage,
    errorMessage,
    handleChange,
    handleSubmit,
  } = useCreateEventModal()

  const handleSubmitAndReload = async () => {
    const success = await handleSubmit(closeModal)
    if (success) reloadEvents()
  }

  return (
    <Modal isOpen={true} onClose={() => closeModal(false)} size="xl">
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent
        borderRadius="none"
        maxW="700px"
        p="20px"
        maxH="90vh"
        height="auto"
        overflow="hidden"
      >
        <ModalHeader mt="20px">
          <ModalCloseButton />
          <Heading fontSize="30px">Create Event</Heading>
          <Divider my="15px" />
        </ModalHeader>

        <ModalBody overflow="auto">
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

          {["start", "end"].map((prefix, idx) => (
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
                value={eventData.location}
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
            <Button w="120px" h="48px" onClick={handleSubmitAndReload}>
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
  )
}
