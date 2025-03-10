import { Menu, MenuButton, MenuList, MenuItem, Button } from "@chakra-ui/react"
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
      <MenuButton as={Button} rightIcon={<ChevronDownIcon />}>
        {selected.length > 0 ? selected.join(", ") : placeholder}
      </MenuButton>
      <MenuList>
        {options.map((option) => (
          <MenuItem key={option} onClick={() => toggleOption(option)}>
            {option} {selected.includes(option) ? "✓" : ""}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  )
}
