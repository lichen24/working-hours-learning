import { ReactNode, useState, useEffect } from "react"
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
import { IconBox } from "../../../components/IconBox"
import { ChevronDownIcon } from "@chakra-ui/icons"

interface FilterProps {
  icon: ReactNode
  label: string
  content: {
    [key: string]: string[]
  }
  closeOnSelect: boolean
  sortingValues: string[]
  setSortingValues: (values: string[]) => void
}

export const Filter: React.FC<FilterProps> = ({
  icon,
  label,
  content,
  closeOnSelect,
  sortingValues,
  setSortingValues,
}) => {
  const [valueClicked, setValueClicked] = useState("")

  // TODO: A bug that closes the menu when clicked any value
  // This will check if the value is already a soritng value
  // remove it if it is
  // add it if it is not
  useEffect(() => {
    if (valueClicked === "") {
      return
    } else if (sortingValues.includes(valueClicked)) {
      setSortingValues(sortingValues.filter((value) => value !== valueClicked))
    } else {
      setSortingValues([...sortingValues, valueClicked])
    }
  }, [valueClicked])

  return (
    <Flex
      position={"relative"}
      w={"220px"}
      minW={"220px"}
      maxW={"220px"}
      alignItems={"center"}
    >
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

      <Menu closeOnSelect={closeOnSelect} isLazy={true}>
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
          Select...
        </MenuButton>

        <MenuList>
          {Object.keys(content).map((subtitle) => (
            <MenuOptionGroup
              title={subtitle}
              key={subtitle}
              type="checkbox"
              defaultValue={sortingValues}
            >
              {content[subtitle].map((item) => (
                <MenuItemOption
                  value={item}
                  key={item}
                  onClick={() => setValueClicked(item)}
                >
                  {item}
                </MenuItemOption>
              ))}
            </MenuOptionGroup>
          ))}
        </MenuList>
      </Menu>
    </Flex>
  )
}
