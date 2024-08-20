import { SmallCloseIcon } from "@chakra-ui/icons"
import {
  Button,
  Flex,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react"
import { BsChevronDown } from "react-icons/bs"

export interface Props {
  selectedItems: string[]
  setSelectedItems: (values: string[]) => void
  values: string[]
}

export const MenuElement = ({
  values,
  selectedItems,
  setSelectedItems,
}: Props) => {
  const removeItem = (value: string) => {
    setSelectedItems(selectedItems.filter((item) => item !== value))
  }

  const handleMenuItemClick = (item: string) => {
    if (selectedItems.includes(item)) {
      removeItem(item)
      return
    }
    setSelectedItems(selectedItems.concat(item))
  }

  return (
    <>
      <Menu>
        <MenuButton
          as={Button}
          rightIcon={<BsChevronDown />}
          bg={"white"}
          borderColor={"#E9ECEF"}
          color={"firma.text"}
          _hover={{ boxShadow: "none" }}
          width={"95%"}
        >
          select
        </MenuButton>

        <MenuList>
          {values.map((value, index) => {
            return (
              <MenuItem key={index} onClick={() => handleMenuItemClick(value)}>
                {value}
              </MenuItem>
            )
          })}
        </MenuList>
      </Menu>

      <Flex minH={"50px"} w={"100%"} wrap={"wrap"}>
        {selectedItems.map((value) => {
          return (
            <Button
              key={value}
              variant={"gentleWhite"}
              rightIcon={<SmallCloseIcon />}
              onClick={() => removeItem(value)}
            >
              {value}
            </Button>
          )
        })}
      </Flex>
    </>
  )
}
