import LocationIcon from "@/assets/admin-location-icon.png"
import { Event } from "@/types/event/response"
import {
  Box,
  Divider,
  Flex,
  Heading,
  Img,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Select,
  Text,
  Textarea,
} from "@chakra-ui/react"
import { modalStyles as styles } from "./create-event-modal-styles"
import { CustomFileUpload } from "./custom-image-upload"

interface Props {
  event: Event
  closeModal: (value: boolean) => void
}

export const ViewEventModal = ({ event, closeModal }: Props) => {
  return (
    <Modal isOpen={true} onClose={() => closeModal(false)} size="xl">
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent borderRadius="none" maxW="700px" p="20px">
        <ModalHeader mt="20px">
          <ModalCloseButton />
          <Heading fontSize="30px">View Event</Heading>
          <Divider my="15px" />
        </ModalHeader>

        <ModalBody>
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
                  isReadOnly
                  value={(event as any)[field]}
                  {...styles.textarea}
                />
              ) : (
                <Input
                  isReadOnly
                  value={(event as any)[field]}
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
                isReadOnly
                value={event.eventTypeId}
                {...styles.select}
                color="#000000"
              >
                <option>{event.eventTypeId}</option>
              </Select>
            </Box>

            <Box w="50%" ml="-18px">
              <Text {...styles.header}>Image</Text>
              <Box pointerEvents="none">
                <CustomFileUpload onFileChange={() => {}} />
              </Box>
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
                  isReadOnly
                  type="date"
                  value={
                    event[`${prefix}Date` as keyof Event]
                      ?.toString()
                      ?.slice(0, 10) || ""
                  }
                  {...styles.dateInput}
                  color="#000000"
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
                  isReadOnly
                  type="time"
                  value={
                    event[`${prefix}Date` as keyof Event]
                      ?.toString()
                      ?.slice(11, 16) || ""
                  }
                  {...styles.timeInput}
                  color="#000000"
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
                isReadOnly
                placeholder="Enter Event Location"
                value={event.location ?? ""}
                {...styles.locationInput}
                pr="40px"
                color="#000000"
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
          </Box>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}
