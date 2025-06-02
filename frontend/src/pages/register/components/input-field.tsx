import {
  InputGroup,
  InputLeftElement,
  Input,
  Image,
  Text,
  Box,
} from "@chakra-ui/react"

interface Props {
  placeholder: string
  type: string
  icon: string
  label?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const InputField = ({
  placeholder,
  type,
  icon,
  label,
  value,
  onChange,
}: Props) => {
  return (
    <Box mt="2">
      <Text textAlign="left" color="#2B2E48" mb="2" fontSize="14">
        {label}
      </Text>

      <InputGroup width="100%">
        <InputLeftElement
          pointerEvents="none"
          height="100%"
          display="flex"
          justifyContent="center"
          alignItems="center"
          ml="3"
        >
          <Image src={icon} height="18px" />
        </InputLeftElement>

        <Input
          placeholder={placeholder}
          type={type}
          value={value}
          onChange={onChange}
          fontWeight="500"
          bg="#F8F9FA"
          border="1px solid #E9ECEF"
          borderRadius="full"
          fontSize="16px"
          height="50px"
          pl="48px"
        />
      </InputGroup>
    </Box>
  )
}
