import { SearchIcon } from "@chakra-ui/icons"
import {
  Flex,
  Input,
  InputGroup,
  InputLeftElement,
  Circle,
} from "@chakra-ui/react"
// TODO Needs refactoring / reDO

export const SearchBar = () => {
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
