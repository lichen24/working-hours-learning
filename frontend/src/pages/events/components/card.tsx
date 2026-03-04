import type { Event } from "@/types/event/response"
import { Box, Heading, Image, Text } from "@chakra-ui/react"

export const Card = ({ event }: { event: Event }) => {
  const startDate = new Date(event.startDate)
  const endDate = event.endDate ? new Date(event.endDate) : null
  const formatTime = (d: Date) =>
    `${d.getHours().toString().padStart(2, "0")}:${d
      .getMinutes()
      .toString()
      .padStart(2, "0")}`
  return (
    <Box
      p={5}
      display="flex-wrap"
      bgColor="white"
      borderRadius="md"
      boxShadow="md"
    >
      <Box display="flex" alignItems="center" mb={4}>
        <Image
          borderRadius="50%"
          bgColor="gray.200"
          minWidth="12"
          minHeight="12"
          mr={3}
        />
        <Heading size="md">{event.title}</Heading>
      </Box>
      <Text mb={4} whiteSpace="pre-line">
        {event.description}
      </Text>
      <Box>
        <Text>Starting at: {formatTime(startDate)}</Text>
        <Text>Finished at: {endDate ? formatTime(endDate) : "-"}</Text>
        <Text>Location: {event.location}</Text>
        <Text>Date: {startDate.toLocaleDateString()}</Text>
      </Box>
    </Box>
  )
}
