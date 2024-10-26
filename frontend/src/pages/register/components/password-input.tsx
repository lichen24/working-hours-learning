import {
  InputGroup,
  InputLeftElement,
  Input,
  Image,
  Box,
} from "@chakra-ui/react"
import lock from "../../../assets/lock.png"

export const PasswordInputField = () => {
  return (
    <Box mt="2">
      <InputGroup width="100%">
        <InputLeftElement
          pointerEvents="none"
          height="100%"
          display="flex"
          justifyContent="center"
          alignItems="center"
          ml="3"
        >
          <Image src={lock} height="16px" />
        </InputLeftElement>

        <Input
          placeholder="Enter your password"
          type="password"
          fontWeight="500"
          bg="#F8F9FA"
          border="1px solid #E9ECEF"
          borderRadius="full"
          fontSize="16px"
          height="56px"
          pl="48px"
        />
      </InputGroup>
    </Box>
  )
}
