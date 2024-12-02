import { SearchIcon } from "@chakra-ui/icons"
import {
  Box,
  Input,
  InputGroup,
  InputLeftElement,
  Circle,
} from "@chakra-ui/react"
// TODO Needs refactoring / reDO
export const SearchBar = () => {
  return (
    <Box>
      <InputGroup>
        <InputLeftElement
          pointerEvents="none"
          height="100%"
          display="flex"
          justifyContent="center"
          alignItems="center"
          ml="10px"
        >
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
          w="200px"
          h="50px"
          pl="60px"
        />
      </InputGroup>
    </Box>
  )
}
