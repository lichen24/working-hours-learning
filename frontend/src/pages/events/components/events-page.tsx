import {
  Box,
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react"
import axios from "axios"
import { useEffect, useState } from "react"
import { Card } from "./card"

// Define the type for your event
interface Event {
  id: string
  title: string
  description: string
  type: string
  location: string
  startDate: string
  endDate: string
}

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
        const response = await axios.get("http://localhost:3001/api/v1/events")
        setEvents(response.data)
      } catch (error) {
        console.error("Error fetching events:", error)
      }
    }

    fetchEvents()
  }, [])

  // Get the current date
  const currentDate = new Date()

  // Separate the events into upcoming and past
  const upcomingEvents = events.filter(
    (event) => new Date(event.startDate) >= currentDate
  )
  const pastEvents = events.filter(
    (event) => new Date(event.endDate) < currentDate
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
            <Flex wrap="wrap" justify="center">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((event, index) => (
                  <Card
                    key={index}
                    event={{ ...event, endDate: new Date(event.endDate) }}
                  />
                ))
              ) : (
                <Text>No upcoming events</Text>
              )}
            </Flex>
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
            <Flex wrap="wrap" ml="70px">
              {pastEvents.length > 0 ? (
                pastEvents.map((event, index) => (
                  <Card
                    key={index}
                    event={{ ...event, endDate: new Date(event.endDate) }}
                  />
                ))
              ) : (
                <Text>No past events</Text>
              )}
            </Flex>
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
