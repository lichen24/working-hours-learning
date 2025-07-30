import { Flex } from "@chakra-ui/react"
import { SearchBar } from "../../../components/searchbar"
import { EntriesDropDown } from "../../../components/entries-drop-down"
import { ProjectStatusDropdown } from "../project-status-dropdown"
import React from "react"
import { ProjectStatus } from "@/types/project/enums"
import { ProjectTypeDropdown } from "../project-type-dropdown"
import { ProjectType } from "@/types/project/enums"
import { PaginationFilter } from "@/types/pagination/response.ts"

interface Props {
  setTake: (take: number) => void
  setFilter: React.Dispatch<React.SetStateAction<PaginationFilter>>
}

export const ProjectControls = ({ setTake, setFilter }: Props) => {
  const [selectedStatus, setSelectedStatus] =
    React.useState<ProjectStatus | null>(null)
  const [selectedType, setSelectedType] = React.useState<ProjectType | null>(
    null
  )

  const handleStatusSelect = (item: ProjectStatus) => {
    const newStatus = item === selectedStatus ? undefined : item
    setSelectedStatus(newStatus ?? null)
    setFilter((prev) => ({
      ...prev,
      status: newStatus ? [newStatus] : undefined,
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
