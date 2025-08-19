import { Box, Flex, Input, Text } from "@chakra-ui/react"

interface InputFieldProps {
  label: string
  placeholder?: string
  type?: string
  width?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const InputField = ({
  placeholder,
  type,
  label,
  width = "292px",
  value,
  onChange,
}: InputFieldProps) => {
  return (
    <Box mt="2">
      <Flex justifyContent="flex-start" fontWeight="500" lineHeight="14px">
        <Text textAlign="left" color="#2B2E48" mb="10px" fontSize="14px">
          {label}
        </Text>
        <Text color="firma.red">*</Text>
      </Flex>

      <Input
        placeholder={placeholder}
        type={type}
        bg="#F5F7FA"
        border="1px solid #EBEDF0"
        borderRadius="16px"
        fontSize="16px"
        h="52px"
        w={width}
        pl="20px"
        _placeholder={{ color: "#AEB4BD" }}
        mb="10px"
        lineHeight="24px"
        fontWeight="500"
        value={value}
        onChange={onChange}
      />
    </Box>
  )
}
