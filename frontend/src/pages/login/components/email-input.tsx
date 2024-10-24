import {
  InputGroup,
  InputLeftElement,
  Input,
  Image,
  Box,
} from "@chakra-ui/react"
import sms from "../../../assets/sms.png"

export const EmailInputField = () => {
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
          <Image src={sms} height="16px" />
        </InputLeftElement>

        <Input
          placeholder="Enter your school e-mail"
          type="email"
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
