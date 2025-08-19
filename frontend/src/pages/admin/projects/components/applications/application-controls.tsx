import { PaginationFilter } from "@/types/pagination/response.ts"
import { ProjectStatus, ProjectType } from "@/types/project/enums"
import { Flex } from "@chakra-ui/react"
import { useState } from "react"
import { EntriesDropDown } from "../../../components/entries-drop-down"
import { SearchBar } from "../../../components/searchbar"
import { ProjectStatusDropdown } from "../project-status-dropdown"
import { ProjectTypeDropdown } from "../project-type-dropdown"

interface Props {
  setTake: (take: number) => void
  setFilter: React.Dispatch<React.SetStateAction<PaginationFilter>>
}

export const ProjectControls = ({ setTake, setFilter }: Props) => {
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus[]>([])

  const [selectedType, setSelectedType] = useState<ProjectType | null>(null)

  const handleStatusSelect = (statuses: ProjectStatus[]) => {
    setSelectedStatus(statuses)
    setFilter((prev) => ({
      ...prev,
      status: statuses.length > 0 ? statuses : undefined,
    }))
  }
  const handleTypeSelect = (item: ProjectType) => {
    const newType = item === selectedType ? undefined : item
    setSelectedType(newType ?? null)
    setFilter((prev) => ({
      ...prev,
      type: newType ? [newType] : undefined,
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
    <Flex
      gap={8}
      alignItems="center"
      justify="space-between"
      py="10px"
      wrap="wrap"
      w="100%"
    >
      <EntriesDropDown setTake={setTake} />
      <Flex gap={8} alignItems="center">
        <SearchBar handleSearch={handleSearch} />
        <ProjectTypeDropdown
          selected={selectedType}
          onSelect={handleTypeSelect}
        />

        <ProjectStatusDropdown
          selected={selectedStatus}
          onSelect={handleStatusSelect}
        />
      </Flex>
    </Flex>
  )
}
