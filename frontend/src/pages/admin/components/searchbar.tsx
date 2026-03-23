import {
  displaySearchValue,
  normalizeSearchValue,
} from "@/utils/search-value-utils"
import { SearchIcon } from "@chakra-ui/icons"
import {
  Circle,
  Flex,
  Input,
  InputGroup,
  InputLeftElement,
} from "@chakra-ui/react"
import React, { useState } from "react"
// TODO Needs refactoring / reDO

interface SearchBarProps {
  handleSearch?: (query: string) => void
  searchValue?: string
}

export const SearchBar = ({
  handleSearch,
  searchValue: externalValue,
}: SearchBarProps) => {
  const [searchValue, setSearchValue] = useState(externalValue ?? "")

  // Sync with external value when it changes (e.g., on page load or navigation)
  React.useEffect(() => {
    setSearchValue(externalValue ?? "")
  }, [externalValue])

  const formattedSearchValue = displaySearchValue(searchValue)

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
          value={formattedSearchValue}
          onChange={(event) =>
            handleSearch?.(normalizeSearchValue(event.target.value))
          }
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
