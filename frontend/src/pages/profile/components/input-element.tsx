import { User } from "@/types/user/response"
import {
  Flex,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
} from "@chakra-ui/react"
import { Dispatch, SetStateAction } from "react"

interface InputElementProps {
  text: string
  value: string
  type?: string
  icon: React.ReactNode
  setter: Dispatch<SetStateAction<User>>
  disabled?: boolean
}

export const InputElement = ({
  text,
  value,
  type,
  icon,
  setter,
  disabled,
}: InputElementProps) => {
  return (
    <Flex direction={"column"} mt={"16px"}>
      <Text fontSize={"14px"} fontWeight={500}>
        {text}
      </Text>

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
          value={value}
          w={{ lg: "364px" }}
          h={"50px"}
          onChange={(event) =>
            text === "First Name"
              ? setter((prev) => ({ ...prev, firstName: event.target.value }))
              : setter((prev) => ({ ...prev, lastName: event.target.value }))
          }
          required
          disabled={disabled}
        />
      </InputGroup>
    </Flex>
  )
}
