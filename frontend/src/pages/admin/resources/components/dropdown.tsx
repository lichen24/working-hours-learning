import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
  Flex,
  Box,
  Text,
} from "@chakra-ui/react"
import { ChevronDownIcon } from "@chakra-ui/icons"
import { FiCheckSquare } from "react-icons/fi"

interface MultiSelectFilterProps {
  options: string[]
  selected: string[]
  onChange: (selected: string[]) => void
  placeholder: string
}

export const MultiSelectFilter = ({
  options,
  selected,
  onChange,
  placeholder,
}: MultiSelectFilterProps) => {
  const toggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((o) => o !== option))
    } else {
      onChange([...selected, option])
    }
  }

  return (
    <Menu closeOnSelect={false}>
      <MenuButton
        as={Button}
        rightIcon={<ChevronDownIcon />}
        bg="white"
        color="gray.600"
      >
        {placeholder}
      </MenuButton>
      <MenuList bg="white" color="gray.600">
        {options.map((option) => (
          <MenuItem
            key={option}
            onClick={() => toggleOption(option)}
            bg="white"
            color="gray.600"
          >
            <Flex align="center" gap="8px">
              <Box
                border="1px solid"
                borderColor="gray.300"
                w="24px"
                h="24px"
                borderRadius="4px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                bg={selected.includes(option) ? "#6473FF" : "white"}
              >
                {selected.includes(option) && (
                  <FiCheckSquare color="white" size="16px" />
                )}
              </Box>
              <Text color={selected.includes(option) ? "blue.500" : "gray.600"}>
                {option}
              </Text>
            </Flex>
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  )
}
