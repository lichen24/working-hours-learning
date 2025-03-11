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
        {selected.length > 0 ? selected.join(", ") : placeholder}
      </MenuButton>
      <MenuList bg="white" color="gray.600">
        {options.map((option) => (
          <MenuItem
            key={option}
            onClick={() => toggleOption(option)}
            bg="white"
            color="gray.600"
          >
            {option} {selected.includes(option) ? "✓" : ""}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  )
}

interface DropDownMenuProps {
  title: string
  option: string
}

export const DropDownMenu = ({ title, option }: DropDownMenuProps) => {
  return (
    <Flex
      borderRadius="80px"
      w="200px"
      h="50px"
      justifyContent="center"
      alignItems="center"
      overflow="visible"
    >
      <Menu>
        <MenuButton
          as={Button}
          variant="white"
          border="1px solid"
          borderColor="gray.200"
          color="gray.600"
          h="50px"
          w="200px"
          textAlign="left"
          _hover={{ boxShadow: "none" }}
          m="none"
          bg="white"
        >
          <Flex
            fontSize="14px"
            fontWeight="400"
            justifyContent="space-between"
            alignItems="center"
          >
            <Flex gap="2">
              <Text color="gray.600">{title} :</Text>
              <Text color="gray.600" maxWidth="175px" isTruncated>
                {option}
              </Text>
            </Flex>
            <Box mr="2">
              <ChevronDownIcon />
            </Box>
          </Flex>
        </MenuButton>
        <MenuList bg="white" color="gray.600">
          <MenuItem>Option 1</MenuItem>
          <MenuItem>Option 2</MenuItem>
          <MenuItem>Option 3</MenuItem>
        </MenuList>
      </Menu>
    </Flex>
  )
}
