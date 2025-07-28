import { Filter } from "@/components/search-bar/filter"
import { Button, Flex } from "@chakra-ui/react"
import { BsList } from "react-icons/bs"

interface ResourcesControlsProps {
  viewMode: "course" | "year"
  setViewMode: (mode: "course" | "year") => void

  categories: {
    [key: string]: string[]
  }
  selectedFilters: string[]
  setSelectedFilters: (filters: string[]) => void
}

export const ResourcesControls = ({
  viewMode,
  setViewMode,
  selectedFilters,
  setSelectedFilters,
  categories,
}: ResourcesControlsProps) => {
  let title: string
  if (viewMode === "course") {
    title = "Courses"
  } else {
    title = "Years"
  }
  return (
    <Flex justifyContent="space-between" alignItems="center" mt="3">
      <Flex alignItems="center" gap="7">
        <Button
          pt="6"
          pb="6"
          pr="10"
          pl="10"
          variant={viewMode === "course" ? "blue" : "outline"}
          onClick={() => setViewMode("course")}
        >
          Course-wise
        </Button>
        <Button
          pt="6"
          pb="6"
          pr="10"
          pl="10"
          variant={viewMode === "year" ? "blue" : "outline"}
          onClick={() => setViewMode("year")}
        >
          Year-wise
        </Button>
      </Flex>
      <Flex mr="20">
        <Filter
          sortingValues={selectedFilters}
          setSortingValues={setSelectedFilters}
          icon={<BsList />}
          label={title}
          content={categories}
          closeOnSelect={false}
        />
      </Flex>
    </Flex>
  )
}
