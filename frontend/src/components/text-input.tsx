import { Flex, FormControl, Input, Text } from "@chakra-ui/react"

interface Props {
  placeholder: string
  type: string
  label: string
  w?: string
  value?: string
  isRequired?: boolean
  maxLength?: number
  minLength?: number
  bg?: string
  borderColor?: string
  borderRadius?: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  mt?: string
}

export const TextInput = ({
  placeholder,
  type,
  label,
  value,
  isRequired,
  maxLength,
  minLength,
  onChange,
  bg = "gray.50",
  borderColor = "gray.200",
  borderRadius = "full",
  w = "full",
  mt = "2%",
}: Props) => {
  return (
    <FormControl mt={mt} isRequired={isRequired} w={w}>
      <Flex>
        <Text
          textAlign="left"
          color="firma.text"
          mb="2%"
          fontSize="sm"
          fontWeight="medium"
        >
          {label}
        </Text>
        {isRequired && (
          <Text color="firma.red" fontWeight="medium">
            *
          </Text>
        )}
      </Flex>

      <Input
        maxLength={maxLength}
        minLength={minLength}
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={onChange}
        h="3.2rem"
        w="full"
        pl="1.5rem"
        borderRadius={borderRadius}
        bg={bg}
        borderColor={borderColor}
      />
    </FormControl>
  )
}
