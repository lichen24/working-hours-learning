import {
  Box,
  Button,
  Checkbox,
  Flex,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react"
import { BsChevronDown } from "react-icons/bs"

interface DropdownMenuItem {
  text: string
  textColor?: string
}

interface DropdownMenuProps<T extends string | number> {
  title?: string
  options: Record<T, DropdownMenuItem>
  selectedKey?: T | null
  onSelect: (key: T) => void
  showCheckbox?: boolean
  renderCheckbox?: (checked: boolean, itemKey: T) => React.ReactNode
}

export const DropdownMenu = <T extends string | number>({
  title,
  options,
  selectedKey,
  onSelect,
  showCheckbox = false,
  renderCheckbox,
}: DropdownMenuProps<T>) => {
  const selectedItem = selectedKey ? options[selectedKey] : undefined

  return (
    <Box>
      <Menu closeOnSelect={false}>
        <MenuButton
          as={Button}
          variant="white"
          borderColor="shade.200"
          color={selectedItem?.textColor ?? "black"}
          h="50px"
          w="200px"
          textAlign="left"
          _hover={{ boxShadow: "none" }}
          m={0}
        >
          <Flex
            fontSize="sm"
            fontWeight="normal"
            justifyContent="space-between"
            alignItems="center"
          >
            <Flex gap="2" overflow="hidden">
              {title && <Text color="firma.shade">{title} :</Text>}
              <Text
                color={selectedItem?.textColor ?? "black"}
                isTruncated
                whiteSpace="nowrap"
              >
                {selectedItem?.text ?? "Select"}
              </Text>
            </Flex>
            <Box w="1/10">
              <BsChevronDown />
            </Box>
          </Flex>
        </MenuButton>

        <MenuList maxH="200px" overflowY="auto">
          {Object.entries(options).map(([key, option]) => {
            const { text, textColor } = option as {
              text: string
              textColor: string
            }
            const checked = key === selectedKey
            return (
              <MenuItem
                fontWeight={500}
                key={key}
                onClick={() => onSelect(key as T)}
                backgroundColor={checked ? "gray.100" : "transparent"}
              >
                <Flex alignItems="center" gap={4}>
                  {showCheckbox &&
                    (renderCheckbox ? (
                      renderCheckbox(checked, key as T)
                    ) : (
                      <Checkbox
                        isChecked={checked}
                        size="lg"
                        pointerEvents="none"
                        colorScheme="primary"
                        borderRadius="full"
                      />
                    ))}
                  <Text color={textColor}>{text}</Text>
                </Flex>
              </MenuItem>
            )
          })}
        </MenuList>
      </Menu>
    </Box>
  )
}
