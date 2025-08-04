import { PaginationFilter } from "@/types/pagination/response.ts"
import { Button, Flex } from "@chakra-ui/react"
import React from "react"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"
import { Tabs } from "./admin-settings-table"

interface Props {
  dataType: string
  setDataType: (type: Tabs) => void
  setTake: (take: number) => void
  setFilter: React.Dispatch<React.SetStateAction<PaginationFilter>>
}

export const AdminTableControls = ({
  dataType,
  setDataType,
  setTake,
  setFilter,
}: Props) => {
  const options = Object.values(Tabs)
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
    <Flex gap="4%" flexWrap="wrap" w="100%">
      <EntriesDropDown setTake={setTake} />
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
      <SearchBar handleSearch={handleSearch} />
    </Flex>
  )
}
