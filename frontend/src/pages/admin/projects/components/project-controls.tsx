import { Flex } from "@chakra-ui/react"
import { SearchBar } from "../../components/searchbar"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { ProjectStatusDropdown } from "./project-status-dropdown"
import React from "react"
import { ProjectStatus } from "@/types/project/enums"
import { ProjectTypeDropdown } from "./project-type-dropdown"
import { ProjectType } from "@/types/project/enums"

//TODO: Filtering

export const ProjectControls = () => {
  const [selectedStatus, setSelectedStatus] =
    React.useState<ProjectStatus | null>(null)
  const [selectedType, setSelectedType] = React.useState<ProjectType | null>(
    null
  )

  const handleStatusSelect = (item: ProjectStatus) => {
    item === selectedStatus ? setSelectedStatus(null) : setSelectedStatus(item)
  }
  const handleTypeSelect = (item: ProjectType) => {
    item === selectedType ? setSelectedType(null) : setSelectedType(item)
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
      <EntriesDropDown />
      <Flex gap={8} alignItems="center">
        <SearchBar />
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
