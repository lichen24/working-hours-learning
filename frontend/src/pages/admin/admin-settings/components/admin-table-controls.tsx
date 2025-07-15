import { Button, Flex } from "@chakra-ui/react"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"
import { Tabs } from "./admin-settings-table"

interface Props {
  dataType: string
  setDataType: (type: Tabs) => void
}

export const AdminTableControls = ({ dataType, setDataType }: Props) => {
  const options = Object.values(Tabs)

  return (
    <Flex gap="4%" flexWrap="wrap">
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
      <SearchBar />
    </Flex>
  )
}
