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
import { useState } from "react"
import { BsChevronDown } from "react-icons/bs"

interface Props {
  title: string
  items: string[]
}

export const DropDownMenu = ({ title, items }: Props) => {
  const [value, setValue] = useState("Select")

  const handleValueChange = (item: string) => {
    setValue(item)
  }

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
          border="1px solid #EBEDF0"
          color="firma.text"
          h="50px"
          w="200px"
          textAlign="left"
          _hover={{ boxShadow: "none" }}
          m="none"
        >
          <Flex
            fontSize="14px"
            fontWeight="400"
            justifyContent={"space-between"}
            alignItems="center"
          >
            <Flex gap="2">
              <Text color="#8A9099">{title} :</Text>
              <Text color="#5C6066" maxWidth="175px" isTruncated>
                {value}
              </Text>
            </Flex>
            <Box mr="2">
              <BsChevronDown />
            </Box>
          </Flex>
        </MenuButton>
        <MenuList>
          {items.map((item) => (
            <MenuItem key={item} onClick={() => handleValueChange(item)}>
              {item}
            </MenuItem>
          ))}
        </MenuList>
      </Menu>
    </Flex>
  )
}
