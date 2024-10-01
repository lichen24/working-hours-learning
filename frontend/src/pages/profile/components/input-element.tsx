import {
  Flex,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
} from "@chakra-ui/react"

interface InputElementProps {
  text: string
  value: string
  type?: string
  icon: React.ReactNode
}

export const InputElement = ({
  text,
  value,
  type,
  icon,
}: InputElementProps) => {
  return (
    <Flex direction={"column"} m={"20px"} gap={2}>
      <Text fontSize={"15px"}>{text}</Text>

      <InputGroup>
        <InputLeftElement pointerEvents="none" h={"50px"}>
          {icon}
        </InputLeftElement>

        <Input
          id={text}
          type={type ?? "text"}
          placeholder={`Enter ${text}`}
          bg={"#F8F9FA"}
          border={"1px solid #E9ECEF"}
          borderRadius={"full"}
          defaultValue={value}
          pl={"45px"}
          w={"100%"}
          h={"50px"}
          required
        />
      </InputGroup>
    </Flex>
  )
}
