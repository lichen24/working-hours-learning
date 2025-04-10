import { Box, Flex, Button } from "@chakra-ui/react"
import { SearchBar } from "../../components/searchbar"
import { EntriesDropDown } from "../../components/entries-drop-down"

interface Props {
  eventStatus: string
  setEventStatus: (status: string) => void
}

export const TableControls = ({ eventStatus, setEventStatus }: Props) => {
  const eventStatusOptions = ["Upcoming Events", "Past Events"]

  return (
    <Flex justifyContent="space-between" w="100%" alignItems="center">
      {/* Left: Show entries */}
      <Box>
        <EntriesDropDown />
      </Box>

      {/* Right: Event status buttons & Search */}
      <Flex gap="8" alignItems="center">
        {eventStatusOptions.map((status, index) => (
          <Button
            key={index}
            isActive={eventStatus === status}
            onClick={() => setEventStatus(status)}
            variant={eventStatus === status ? "blue" : "white"}
            w="180px"
            h="50px"
            m="none"
          >
            {status}
          </Button>
        ))}
        <Box>
          <SearchBar />
        </Box>
      </Flex>
    </Flex>
  )
}
