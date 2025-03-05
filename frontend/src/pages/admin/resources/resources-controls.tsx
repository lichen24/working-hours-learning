import { Flex, Button, Input } from "@chakra-ui/react"
import { MultiSelectFilter } from "./resources-multiselect-filter"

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
    <Flex
      mb="20px"
      alignItems="center"
      justifyContent="space-between"
      width="100%"
      flexWrap="wrap"
    >
      <Flex gap="20px">
        <Button
          onClick={() => setViewMode("course")}
          bg={viewMode === "course" ? "firma.main" : "white"}
          color={viewMode === "course" ? "white" : "firma.main"}
          border={viewMode === "course" ? "none" : "1px solid"}
          borderColor="firma.main"
        >
          Course-wise
        </Button>
        <Button
          onClick={() => setViewMode("year")}
          bg={viewMode === "year" ? "firma.main" : "white"}
          color={viewMode === "year" ? "white" : "firma.main"}
          border={viewMode === "year" ? "none" : "1px solid"}
          borderColor="firma.main"
        >
          Year-wise
        </Button>
      </Flex>
      <Flex gap="20px" alignItems="center">
        <Input
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          width="200px"
        />
        <MultiSelectFilter
          options={filterOptions}
          selected={selectedFilters}
          onChange={setSelectedFilters}
          placeholder={
            viewMode === "course" ? "Filter by Course" : "Filter by Year"
          }
        />
      </Flex>
    </Flex>
  )
}
