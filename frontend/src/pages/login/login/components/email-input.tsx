import { InputGroup, InputLeftElement, Input, Icon } from "@chakra-ui/react"
import { EmailIcon } from "@chakra-ui/icons"

export const EmailInputField = () => {
  return (
    <InputGroup mt="2">
      <InputLeftElement
        pointerEvents="none"
        color="gray.400"
        height="100%"
        display="flex"
        justifyContent="center"
        alignItems="center"
        ml="3"
      >
        <Icon as={EmailIcon} />
      </InputLeftElement>
      <Input
        placeholder="Enter your school e-mail"
        type="email"
        variant="filled"
        bg="#F8F9FA"
        border="1px solid #E9ECEF"
        borderRadius={"full"}
        fontSize="16px"
        size="lg"
        mb="0.5"
      />
    </InputGroup>
  )
}
