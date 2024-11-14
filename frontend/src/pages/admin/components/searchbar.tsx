import {
  Input,
  InputGroup,
  InputLeftElement,
  Flex,
  Spacer,
} from "@chakra-ui/react"
import { SearchIcon } from "@chakra-ui/icons"
import { NotificationMenu } from "@/components/navbar/notification-menu"

export const SearchBar = () => {
  return (
    <Flex>
      <InputGroup>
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
          fontWeight="500"
          fontSize="20px"
          placeholder="Search..."
          border="1px solid #E9ECEF"
          h="50px"
          borderRadius="72px"
        />
      </InputGroup>
    </Flex>
  )
}
