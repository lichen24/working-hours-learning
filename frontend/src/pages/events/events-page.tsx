import { keepPreviousData, useQuery } from "@tanstack/react-query"
import {
  Box,
  Flex,
  SimpleGrid,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react"
import { useState } from "react"
import { Card } from "./components/card"
import { eventAPI } from "@/services/API/event.ts"
import { DynamicPaginator } from "@/components/dynamic-paginator.tsx"
import { PaginationFilter } from "@/types/pagination/response.ts"
import { EventStatus } from "@/types/event/enums.ts"

const eventQuery = (offset: number, filter: PaginationFilter) => ({
  queryKey: ["events", offset, filter],
  queryFn: () => eventAPI.getPaginated(offset, 6, filter),
  placeholderData: keepPreviousData,
})

export const EventsPage = () => {
  const [eventStatus, setEventStatus] = useState(EventStatus.UPCOMING)
  const [offset, setOffset] = useState<number>(0)
  const { data: eventResponse } = useQuery(
    eventQuery(offset, { status: eventStatus })
  )
  const events = eventResponse?.data ?? []
  const count = eventResponse?.count ?? 0

  const [isOpen, setIsOpen] = useState(false)

  const handleOpenClick = () => {
    setIsOpen(true)
  }

  const handleCloseClick = () => {
    setIsOpen(false)
    setOffset(0)
  }

  const makeEventCards = () => events.map((event, index) => {
    if (index < 3 || isOpen) return (
      <Card
        key={event.id}
        event={{
          ...event,
          endDate:
            event.endDate != null ? new Date(event.endDate) : null,
        }}
      />
    )})

  return (
    <Box p={5} width="100%" bgColor="gray.100">
      <Tabs
        onChange={(index) => {
          setOffset(0)
          setEventStatus(index === 0 ? EventStatus.UPCOMING : EventStatus.PAST)
          setIsOpen(false)
        }}
      >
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
              {count > 0
                ? makeEventCards()
                : (
                  <Text>No upcoming events</Text>
                )}
            </SimpleGrid>
          </TabPanel>

          {/* Past Events */}
          <TabPanel>
            <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
              {count > 0
                ? makeEventCards()
                : (
                  <Text>No past events</Text>
                )}
            </SimpleGrid>
          </TabPanel>
          <Flex justifyContent="flex-end" mt="15px" width="100%">
            <Text
              fontWeight="600"
              color="firma.main"
              cursor="pointer"
              textAlign="right"
              onClick={isOpen ? handleCloseClick : handleOpenClick}
            >
              {count > 3 ? (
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
          {count > 0 && isOpen && (
            <DynamicPaginator
              offset={offset}
              count={count}
              take={6}
              setOffset={setOffset}
            />
          )}
        </TabPanels>
      </Tabs>
    </Box>
  )
}
