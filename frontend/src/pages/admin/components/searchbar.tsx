import React, { useState } from "react"
import { SearchIcon } from "@chakra-ui/icons"
import {
  Flex,
  Input,
  InputGroup,
  InputLeftElement,
  Circle,
} from "@chakra-ui/react"
// TODO Needs refactoring / reDO

interface SearchBarProps {
  handleSearch?: (query: string) => void
}

export const SearchBar = ({ handleSearch }: SearchBarProps) => {
  const [searchValue, setSearchValue] = useState("")

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setSearchValue(value)
    if (handleSearch) {
      handleSearch(value)
    }
  }

  return (
    <Flex h="50px" w="200px">
      <InputGroup>
        <InputLeftElement pointerEvents="none" height="100%" ml="10px">
          <Circle size="30px" bg="#F8F9FA" border="1px solid #E9ECEF">
            <SearchIcon h="12px" />
          </Circle>
        </InputLeftElement>
        <Input
          type="text"
          value={searchValue}
          onChange={onChange}
          bg="#FFFFFF"
          color="#747474"
          fontStyle="Poppins"
          fontWeight="500"
          fontSize="20px"
          placeholder="Search..."
          border="1px solid #E9ECEF"
          borderRadius="72px"
          pl="60px"
          h="100%"
          _placeholder={{
            color: "#747474",
          }}
        />
      </InputGroup>
    </Flex>
  )
}
