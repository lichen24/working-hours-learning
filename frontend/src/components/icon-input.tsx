import {
  Box,
  Flex,
  FormControl,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
} from "@chakra-ui/react"

interface Props {
  disabled?: boolean
  placeholder: string
  isRequired?: boolean
  type: string
  icon: string
  label?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  bg?: string
  borderColor?: string
  w?: string
}

export const IconInput = ({
  disabled = false,
  placeholder,
  type,
  icon,
  label,
  value,
  onChange,
  isRequired,
  bg = "gray.50",
  borderColor = "gray.200",
  w = "full",
}: Props) => {
  return (
    <FormControl mt="2%" isRequired={isRequired}>
      <Box mt="2%">
        <Flex>
          <Text
            textAlign="left"
            color="firma.text"
            mb="2"
            fontSize="14px"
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

        <InputGroup w="full" h="3.2rem" fontWeight="medium">
          <InputLeftElement pointerEvents="none" h="full" ml="0.5rem">
            <Image src={icon} height="20px" width="20px" />
          </InputLeftElement>

          <Input
            disabled={disabled}
            placeholder={placeholder}
            type={type}
            value={value}
            onChange={onChange}
            h="100%"
            w={w}
            pl="3rem"
            borderRadius="full"
            bg={bg}
            borderColor={borderColor}
          />
        </InputGroup>
      </Box>
    </FormControl>
  )
}
