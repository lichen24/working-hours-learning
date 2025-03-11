import { Flex, Button, Input } from "@chakra-ui/react"
import { MultiSelectFilter } from "./dropdown"

interface ResourcesControlsProps {
  viewMode: "course" | "year"
  setViewMode: (mode: "course" | "year") => void
  searchTerm: string
  setSearchTerm: (term: string) => void
  filterOptions: string[]
  selectedFilters: string[]
  setSelectedFilters: (filters: string[]) => void
}

export const ResourcesControls = ({
  viewMode,
  setViewMode,
  searchTerm,
  setSearchTerm,
  filterOptions,
  selectedFilters,
  setSelectedFilters,
}: ResourcesControlsProps) => {
  return (
    <Flex w="100%" gap="35px" mb="20px" alignItems="center">
      <Flex gap="20px" alignItems="center">
        <Button
          w="180px"
          h="50px"
          variant={viewMode === "course" ? "blue" : "white"}
          onClick={() => setViewMode("course")}
        >
          Course-wise
        </Button>
        <Button
          w="180px"
          h="50px"
          variant={viewMode === "year" ? "blue" : "white"}
          onClick={() => setViewMode("year")}
        >
          Year-wise
        </Button>
        <Input
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          w="200px"
          h="50px"
        />
      </Flex>
      <Flex ml="auto">
        <MultiSelectFilter
          options={filterOptions}
          selected={selectedFilters}
          onChange={setSelectedFilters}
          placeholder={
            viewMode === "course" ? "Course: Select" : "Year: Select"
          }
        />
      </Flex>
    </Flex>
  )
}
