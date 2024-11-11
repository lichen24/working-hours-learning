import { Input, InputGroup, InputLeftElement } from "@chakra-ui/react"
import { SearchIcon } from "@chakra-ui/icons"
export const SearchBar = () => {
  return (
    <InputGroup w="200px" size="lg" top="27px" left="43px">
      <InputLeftElement
        pointerEvents="none"
        h="50px"
        children={<SearchIcon color="gray.600" />}
      />
      <Input
        type="text"
        bg="#FFFFFF"
        color="#747474"
        fontStyle="Poppins"
        fontWeight="semibold"
        fontSize="20px"
        placeholder="Search..."
        border="1px solid #E9ECEF"
        h="50px"
        borderRadius="72px"
      />
    </InputGroup>
  )
}
