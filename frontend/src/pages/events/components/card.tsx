import { Heading, Box, Text, Image } from "@chakra-ui/react"
interface Event {
  id: string
  title: string
  description: string
  location: string
  startDate: string
  endDate: Date | null
}
export const Card = ({ event }: { event: Event }) => {
  return (
    <Box
      p={5}
      width={{ base: "100%", lg: "30%" }}
      display="flex-wrap"
      bgColor="white"
      m="10px"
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
        <Text>Time: 09:20pm</Text>
        <Text>Location: {event.location}</Text>
        <Text>Date: {new Date(event.startDate).toLocaleDateString()}</Text>
      </Box>
    </Box>
  )
}
