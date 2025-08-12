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
  labelOnTop?: boolean
  label?: string
  required?: boolean
  options: Record<T, DropdownMenuItem>
  selectedKey?: T | null
  selectedKeys?: T[]
  onSelect: (key: T) => void
  showCheckbox?: boolean
  renderCheckbox?: (checked: boolean, itemKey: T) => React.ReactNode
  closeOnSelect?: boolean
  bg?: string
  borderRadius?: string
  w?: string
  matchWidth?: boolean
}

export const DropdownMenu = <T extends string | number>({
  title,
  labelOnTop = false,
  label,
  required,
  options,
  selectedKey,
  selectedKeys,
  onSelect,
  showCheckbox = false,
  renderCheckbox,
  bg = "white",
  borderRadius = "full",
  w = "200px",
  matchWidth,
  closeOnSelect = false,
}: DropdownMenuProps<T>) => {
  // For single-select, show selectedItem text
  const selectedItem = selectedKey ? options[selectedKey] : undefined
  // For multi-select, show selectedKeys text
  const selectedItemsText =
    selectedKeys && selectedKeys.length > 0
      ? selectedKeys.map((k) => options[k].text).join(", ")
      : undefined

  return (
    <Box>
      <Menu closeOnSelect={closeOnSelect} matchWidth={matchWidth}>
        {labelOnTop && (
          <Flex fontSize="sm" mb="1%" fontWeight="medium">
            <Text> {label} </Text>
            {required && <Text color="firma.red"> * </Text>}
          </Flex>
        )}

        <MenuButton
          as={Button}
          variant="white"
          borderColor="shade.200"
          color={selectedItem?.textColor ?? "black"}
          h="50px"
          w={w}
          textAlign="left"
          _hover={{ boxShadow: "none" }}
          m={0}
          bg={bg}
          borderRadius={borderRadius}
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
                {selectedItemsText ?? selectedItem?.text ?? "Select"}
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
            // Multi-select: checked if key is in selectedKeys
            // Single-select: checked if key === selectedKey
            const checked = selectedKeys
              ? selectedKeys.includes(key as T)
              : key === selectedKey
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
