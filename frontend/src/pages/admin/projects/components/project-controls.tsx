import type { ProjectType } from "@/types/project/enums"
import { Flex } from "@chakra-ui/react"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"
import { ProjectTypeDropdown } from "./project-type-dropdown"

interface Props {
  selectedType: ProjectType | null
  onTypeSelect: (type: ProjectType | null) => void
  onSearch: (query: string) => void
  searchValue: string
  statusDropdown?: React.ReactNode
}

export const ProjectControls = ({
  selectedType,
  onTypeSelect,
  onSearch,
  searchValue,
  statusDropdown,
}: Props) => {
  const handleTypeSelect = (item: ProjectType) => {
    const newType = item === selectedType ? null : item
    onTypeSelect(newType)
  }

  return (
    <Flex
      gap={8}
      alignItems="center"
      justify="space-between"
      wrap="wrap"
      w="100%"
    >
      <EntriesDropDown />
      <Flex gap={8} alignItems="center">
        <SearchBar handleSearch={onSearch} searchValue={searchValue} />
        <ProjectTypeDropdown
          selected={selectedType}
          onSelect={handleTypeSelect}
        />
        {statusDropdown}
      </Flex>
    </Flex>
  )
}
