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
import { StudentStatus } from "@/types/user/enums"
import { PaginationFilter } from "@/types/pagination/response.ts"

interface Props {
  title: string
  items: string[]
  filter: PaginationFilter
  selected: string | null
  setSelected: (status: string | null) => void
}

export const DropdownMenu = ({
  title,
  items,
  filter,
  selected,
  setSelected,
}: Props) => {
  const handleSelect = (status: string) => {
    status === selected ? setSelected(null) : setSelected(status)
  }
  // Remove mark as active if active students are selected
  const filteredStatus =
    filter.status === StudentStatus.ACTIVE
      ? items.filter((item) => item !== "Active")
      : filter.status === StudentStatus.INACTIVE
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
          {filteredStatus.map((status) => (
            <MenuItem
              key={status}
              onClick={() => handleSelect(status)}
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
                    bg={status === selected ? "firma.main" : "transparent"}
                  />
                }
                pointerEvents="none"
                isChecked={status === selected}
              />
              <Text
                color={status === selected ? "firma.main" : "firma.shade"}
                fontWeight="medium"
              >
                {status}
              </Text>
            </MenuItem>
          ))}
        </MenuList>
      </Menu>
    </Box>
  )
}
