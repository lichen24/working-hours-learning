import {
  Button,
  Box,
  Text,
  Flex,
  Menu,
  MenuItem,
  MenuButton,
  MenuList,
} from "@chakra-ui/react"
import { ChevronDownIcon } from "@chakra-ui/icons"
import { FiCheckSquare } from "react-icons/fi"

interface DropDownMenuProps {
  title: string
  options: string[]
  selected: string[]
  onChange: (filters: string[]) => void
  placeholder: string
}

export const DropDownMenu = ({
  options,
  selected,
  onChange,
  placeholder,
}: DropDownMenuProps) => {
  const toggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((o) => o !== option))
    } else {
      onChange([...selected, option])
    }
  }

  const displayValue = selected.length > 0 ? selected.join(", ") : placeholder

  return (
    <Flex
      borderRadius="80px"
      w="200px"
      h="50px"
      justifyContent="center"
      alignItems="center"
      overflow="visible"
    >
      <Menu closeOnSelect={false}>
        <MenuButton
          as={Button}
          variant="white"
          border="1px solid #EBEDF0"
          color="firma.text"
          h="50px"
          w="200px"
          textAlign="left"
          _hover={{ boxShadow: "none" }}
          m="none"
          rightIcon={<ChevronDownIcon />}
        >
          <Flex
            fontSize="14px"
            fontWeight="400"
            justifyContent="space-between"
            alignItems="center"
          >
            <Text color="#5C6066" maxWidth="175px" isTruncated>
              {displayValue}
            </Text>
          </Flex>
        </MenuButton>
        <MenuList>
          {options.map((option, index) => (
            <MenuItem key={index} onClick={() => toggleOption(option)}>
              <Flex align="center" gap="2">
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
                <Text
                  color={selected.includes(option) ? "blue.500" : "gray.600"}
                >
                  {option}
                </Text>
              </Flex>
            </MenuItem>
          ))}
        </MenuList>
      </Menu>
    </Flex>
  )
}
