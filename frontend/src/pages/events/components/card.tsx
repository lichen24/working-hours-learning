import { Event } from "@/types/event/response"
import { Box, Heading, Image, Text } from "@chakra-ui/react"

export const Card = ({ event }: { event: Event }) => {
  const startDate = new Date(event.startDate)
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
      <Text mb={4}>{event.description}</Text>
      <Box>
        <Text>
          Time:{" "}
          {startDate.toLocaleTimeString("fi-FI", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })}
        </Text>
        <Text>Location: {event.location}</Text>
        <Text>Date: {startDate.toLocaleDateString()}</Text>
      </Box>
    </Box>
  )
}
