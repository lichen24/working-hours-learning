import { Button, Flex } from "@chakra-ui/react"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"
import { Tabs } from "./admin-settings-table"

interface Props {
  dataType: string
  setDataType: (type: Tabs) => void
  searchValue: string | undefined
  onSearch: (query: string | undefined) => void
}

export const AdminTableControls = ({
  dataType,
  setDataType,
  searchValue,
  onSearch,
}: Props) => {
  const options = Object.values(Tabs)
  const handleSearch = (query: string) => {
    onSearch(query === "" ? undefined : query)
  }

  return (
    <Flex gap="4%" flexWrap="wrap" w="100%">
      <EntriesDropDown />
      {options.map((option) => (
        <Button
          key={option}
          isActive={dataType === option}
          onClick={() => setDataType(option)}
          variant={dataType === option ? "blue" : "white"}
          w="180px"
          h="50px"
          m="none"
        >
          {option}
        </Button>
      ))}
      <SearchBar handleSearch={handleSearch} searchValue={searchValue} />
    </Flex>
  )
}
