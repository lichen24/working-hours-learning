import { eventAPI } from "@/services/API/event"
import { Event } from "@/types/event/response"
import {
  Box,
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  SimpleGrid
} from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { Card } from "./components/card"

export const EventsPage = () => {
  const [events, setEvents] = useState<Event[]>([])
  const [isOpen, setIsOpen] = useState(false)

  function handleOpenClick() {
    setIsOpen(true)
  }
  function handleCloseClick() {
    setIsOpen(false)
  }

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventAPI.getAll()
        setEvents(response)
      } catch (error) {
        console.error("Error fetching events:", error)
      }
    }

    fetchEvents()
  }, [])

  const currentDate = new Date()

  // Separate the events into upcoming and past
  const upcomingEvents = events.filter(
    (event) => new Date(event.startDate) >= currentDate
  )
  const pastEvents = events.filter(
    (event) =>
      (event.endDate != null ? new Date(event.endDate) : 0) < currentDate
  )

  return (
    <Box p={5} width="100%" bgColor="gray.100">
      <Tabs>
        <TabList mb={4}>
          <Tab
            _selected={{
              color: "firma.main",
              borderBottom: "2px solid",
              borderColor: "firma.main",
            }}
            fontWeight="600"
          >
            <Text>Upcoming Events</Text>
          </Tab>
          <Tab
            _selected={{
              color: "firma.main",
              borderBottom: "2px solid",
              borderColor: "firma.main",
            }}
            fontWeight="600"
          >
            Past Events
          </Tab>
        </TabList>

        <TabPanels width="100%">
          {/* Upcoming Events */}
          <TabPanel width="100%">
            <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((event) => (
                  <Card
                    key={event.id}
                    event={{
                      ...event,
                      endDate:
                        event.endDate != null ? new Date(event.endDate) : null,
                    }}
                  />
                ))
              ) : (
                <Text>No upcoming events</Text>
              )}
            </SimpleGrid>
            <Flex justifyContent="flex-end" mt="15px" width="100%">
              <Text
                fontWeight="600"
                color="firma.main"
                cursor="pointer"
                textAlign="right"
                onClick={isOpen ? handleCloseClick : handleOpenClick}
              >
                {upcomingEvents.length > 6 ? (
                  isOpen ? (
                    "View less..."
                  ) : (
                    "View more..."
                  )
                ) : (
                  <Text></Text>
                )}
              </Text>
            </Flex>
          </TabPanel>

          {/* Past Events */}
          <TabPanel>
            <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
              {pastEvents.length > 0 ? (
                pastEvents.map((event) => (
                  <Card
                    key={event.id}
                    event={{
                      ...event,
                      endDate:
                        event.endDate != null ? new Date(event.endDate) : null,
                    }}
                  />
                ))
              ) : (
                <Text>No past events</Text>
              )}
            </SimpleGrid>
            <Box width="100%" mt="15px">
              <Text
                fontWeight="600"
                color="firma.main"
                cursor="pointer"
                textAlign="right"
                onClick={isOpen ? handleCloseClick : handleOpenClick}
              >
                {pastEvents.length > 6 ? (
                  isOpen ? (
                    "View less..."
                  ) : (
                    "View more..."
                  )
                ) : (
                  <Text></Text>
                )}
              </Text>
            </Box>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Box>
  )
}
