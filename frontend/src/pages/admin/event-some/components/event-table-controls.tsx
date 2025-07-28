import React from "react"
import { Box, Flex, Button } from "@chakra-ui/react"
import { SearchBar } from "../../components/searchbar"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { PaginationFilter } from "@/types/pagination/response.ts"
import { EventStatus } from "@/types/event/enums.ts"

interface Props {
  setTake: (take: number) => void
  filter: PaginationFilter
  setFilter: React.Dispatch<React.SetStateAction<PaginationFilter>>
}

export const TableControls = ({ setTake, filter, setFilter }: Props) => {
  const eventStatusOptions = Object.values(EventStatus)

  const setEventStatus = (status: EventStatus) => {
    setFilter((prev) => ({
      ...prev,
      status,
    }))
  }

  const handleSearch = (query: string) => {
    setFilter((prev) => {
      const updated = { ...prev }
      if (query === "") {
        delete updated.name
      } else {
        updated.name = query
      }
      return updated
    })
  }

  return (
    <Flex justifyContent="space-between" w="100%" alignItems="center">
      {/* Left: Show entries */}
      <Box>
        <EntriesDropDown setTake={setTake} />
      </Box>

      {/* Right: Event status buttons & Search */}
      <Flex gap="8" alignItems="center">
        {eventStatusOptions.map((status, index) => (
          <Button
            key={index}
            isActive={filter.status === status}
            onClick={() => setEventStatus(status)}
            variant={filter.status === status ? "blue" : "white"}
            w="180px"
            h="50px"
            m="none"
          >
            {status}
          </Button>
        ))}
        <Box>
          <SearchBar handleSearch={handleSearch} />
        </Box>
      </Flex>
    </Flex>
  )
}
