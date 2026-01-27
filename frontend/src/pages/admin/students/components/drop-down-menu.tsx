import { StudentStatus } from "@/types/user/enums"
import {
  Box,
  Button,
  Checkbox,
  Circle,
  Flex,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react"
import { BsChevronDown } from "react-icons/bs"

interface Props {
  title: string
  items: string[]
  status: StudentStatus
  selected: string | null
  setSelected: (status: string | null) => void
}

export const DropdownMenu = ({
  title,
  items,
  status,
  selected,
  setSelected,
}: Props) => {
  const handleSelect = (item: string) => {
    setSelected(item === selected ? null : item)
  }
  // Remove mark as active if active students are selected
  const filteredStatus =
    status === StudentStatus.ACTIVE
      ? items.filter((item) => item !== "Active")
      : status === StudentStatus.INACTIVE
        ? items.filter((item) => item !== "Inactive")
        : items

  return (
    <Box>
      <Menu>
        <MenuButton
          as={Button}
          variant="white"
          borderColor="shade.200"
          color="firma.text"
          h="50px"
          w="200px"
          textAlign="left"
          _hover={{ boxShadow: "none" }}
          m="none"
        >
          <Flex
            fontSize="sm"
            fontWeight="normal"
            justifyContent="space-between"
            alignItems="center"
          >
            <Flex gap="2" overflow="hidden">
              <Text color="firma.shade">{title} :</Text>
              <Text color="firma.text" isTruncated whiteSpace="nowrap">
                {selected ? selected : "Select"}
              </Text>
            </Flex>
            <Box w="1/10">
              <BsChevronDown />
            </Box>
          </Flex>
        </MenuButton>

        <MenuList p="0" border="1px solid #E9ECEF" overflow="auto">
          {filteredStatus.map((item) => (
            <MenuItem
              key={item}
              onClick={() => handleSelect(item)}
              borderBottom="1px solid #E9ECEF"
              justifyContent="center"
              p="5%"
              gap="2"
            >
              <Checkbox
                variant="circular"
                size="lg"
                icon={
                  <Circle
                    size="50%"
                    bg={item === selected ? "firma.main" : "transparent"}
                  />
                }
                pointerEvents="none"
                isChecked={item === selected}
              />
              <Text
                color={item === selected ? "firma.main" : "firma.shade"}
                fontWeight="medium"
              >
                {item}
              </Text>
            </MenuItem>
          ))}
        </MenuList>
      </Menu>
    </Box>
  )
}
