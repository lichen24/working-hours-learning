import { Flex, Button, Input } from "@chakra-ui/react"
import { DropDownMenu } from "./dropdown"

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
    <Flex justifyContent="space-between" alignItems="center" mb="4">
      <Flex alignItems="center" gap="4">
        <Button
          variant={viewMode === "course" ? "blue" : "outline"}
          onClick={() => setViewMode("course")}
        >
          Course-wise
        </Button>
        <Button
          variant={viewMode === "year" ? "blue" : "outline"}
          onClick={() => setViewMode("year")}
        >
          Year-wise
        </Button>
        <Input
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          width="200px"
        />
      </Flex>
      <DropDownMenu
        title={viewMode === "course" ? "Course" : "Year"}
        options={filterOptions}
        selected={selectedFilters}
        onChange={setSelectedFilters}
        placeholder={viewMode === "course" ? "Course: Select" : "Year: Select"}
      />
    </Flex>
  )
}
