import { EventStatus } from "@/types/event/enums.ts"
import { Box, Button, Flex } from "@chakra-ui/react"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"

interface Props {
  status: EventStatus
  searchValue: string | undefined
  onStatusChange: (status: EventStatus) => void
  onSearch: (query: string | undefined) => void
}

export const TableControls = ({
  status,
  searchValue,
  onStatusChange,
  onSearch,
}: Props) => {
  const eventStatusOptions = Object.values(EventStatus)

  const handleSearch = (query: string) => {
    onSearch(query || undefined)
  }

  return (
    <Flex justifyContent="space-between" w="100%" alignItems="center">
      {/* Left: Show entries */}
      <Box>
        <EntriesDropDown />
      </Box>

      {/* Right: Event status buttons & Search */}
      <Flex gap="8" alignItems="center">
        {eventStatusOptions.map((eventStatus) => (
          <Button
            key={eventStatus}
            isActive={status === eventStatus}
            onClick={() => onStatusChange(eventStatus)}
            variant={status === eventStatus ? "blue" : "white"}
            w="180px"
            h="50px"
            m="none"
          >
            {eventStatus === EventStatus.UPCOMING
              ? "Upcoming Events"
              : "Past Events"}
          </Button>
        ))}
        <Box>
          <SearchBar handleSearch={handleSearch} searchValue={searchValue} />
        </Box>
      </Flex>
    </Flex>
  )
}
