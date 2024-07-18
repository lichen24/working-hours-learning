import {
  Flex,
  Text,
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItemOption,
  MenuOptionGroup,
} from "@chakra-ui/react"
import { ChevronDownIcon } from "@chakra-ui/icons"

import { IconBox } from "../../../components/icon-box"

interface FilterProps {
  icon: React.ReactNode
  label: string
  content: {
    [key: string]: string[]
  }
  closeOnSelect: boolean
  sortingValues: string[]
  setSortingValues: (values: string[]) => void
}

export const Filter = ({
  icon,
  label,
  content,
  closeOnSelect,
  sortingValues,
  setSortingValues,
}: FilterProps) => {
  // TODO: Fix bug that closes the menu when clicking on values
  // This will check if the value is already a sorting value
  // remove it, if it is
  // add it, if it's not

  const handleValueClicked = (item: string) => {
    if (sortingValues.includes(item)) {
      setSortingValues(sortingValues.filter((value: string) => value !== item))
      return
    }

    setSortingValues(sortingValues.concat(item))
  }

  return (
    <Flex position={"relative"} w={"full"} alignItems={"center"}>
      <Text
        pl={"75px"}
        color={"firma.shade"}
        fontSize={"14px"}
        lineHeight={"24px"}
        fontWeight={"500"}
        position={"absolute"}
        top={"-10px"}
      >
        {label}
      </Text>
      <Menu closeOnSelect={closeOnSelect} isLazy lazyBehavior="keepMounted">
        <MenuButton
          as={Button}
          p={"15px"}
          leftIcon={<IconBox icon={icon} />}
          rightIcon={<ChevronDownIcon />}
          bg={"transparent"}
          borderRadius={"none"}
          border={"none"}
          _hover={{ border: "none" }}
          color={"#2B2E48"}
          fontSize={"18px"}
          fontWeight={"500"}
        >
          Select
        </MenuButton>
        <MenuList>
          {Object.keys(content).map((subtitle) => {
            return (
              <MenuOptionGroup
                title={subtitle}
                key={subtitle}
                type="checkbox"
                defaultValue={sortingValues}
              >
                {content[subtitle].map((item) => {
                  return (
                    <MenuItemOption
                      value={item}
                      key={item}
                      onClick={() => handleValueClicked(item)}
                    >
                      {item}
                    </MenuItemOption>
                  )
                })}
              </MenuOptionGroup>
            )
          })}
        </MenuList>
      </Menu>
    </Flex>
  )
}
