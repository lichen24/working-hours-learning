import { SmallCloseIcon } from "@chakra-ui/icons"
import {
  Button,
  Flex,
  Menu,
  MenuButton,
  MenuItem,
  MenuItemOption,
  MenuList,
  MenuOptionGroup,
  Text,
} from "@chakra-ui/react"
import { Dispatch, SetStateAction, useState } from "react"
import { BsChevronDown } from "react-icons/bs"
import { IconBox } from "../../../components/icon-box"
import { CompetenceTrack, Profile } from "../../../types/profile"

interface MenuWithIconProps {
  icon: React.ReactNode
  title: string
  defaultValue: string | undefined | number
  menuOptions: CompetenceTrack[] | string[]
}

export const MenuWithIcon = ({
  icon,
  title,
  defaultValue,
  menuOptions,
}: MenuWithIconProps) => {
  const [value, setValue] = useState(defaultValue)

  const isTrack = (item: CompetenceTrack | string): item is CompetenceTrack => {
    return (item as CompetenceTrack).fullName !== undefined
  }

  return (
    <Flex mt={"22.5px"} mr={"15px"} wrap={"wrap"}>
      <Menu>
        <IconBox icon={icon} size={"45px"} />

        <MenuButton
          as={Button}
          rightIcon={<BsChevronDown />}
          variant={"white"}
          bg={"transparent"}
          border={"none"}
          color={"firma.text"}
          h={"50px"}
          w={"15rem"}
          textAlign={"left"}
          _hover={{ boxShadow: "none" }}
        >
          <Text
            color={"firma.shade"}
            fontSize={"15px"}
            position={"relative"}
            top={"-5px"}
          >
            {title}
          </Text>
          <Text
            id={title}
            w={"100%"}
            whiteSpace={"nowrap"}
            overflow={"hidden"}
            textOverflow={"ellipsis"}
            pb={"1rem"}
          >
            {value}
          </Text>
        </MenuButton>

        <MenuList>
          {menuOptions.map((item, index) => {
            return (
              <MenuItem
                key={index}
                onClick={() => setValue(isTrack(item) ? item.fullName : item)}
              >
                {isTrack(item) ? `${item.fullName} (${item.shortName})` : item}
              </MenuItem>
            )
          })}
        </MenuList>
      </Menu>
    </Flex>
  )
}

export interface MenuProps {
  selectedItems: string[]
  setSelectedItems: Dispatch<SetStateAction<string[]>>
  values: string[]
  profileData: Profile
}

export const MenuElement = ({
  values,
  selectedItems,
  setSelectedItems,
}: MenuProps) => {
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
          select...
        </MenuButton>

        <MenuList>
          <MenuOptionGroup type="checkbox" value={selectedItems}>
            {values.map((value) => {
              return (
                <MenuItemOption
                  value={value}
                  key={value}
                  onClick={() => handleMenuItemClick(value)}
                >
                  {value}
                </MenuItemOption>
              )
            })}
          </MenuOptionGroup>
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
