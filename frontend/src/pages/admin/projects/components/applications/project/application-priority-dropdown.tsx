import { DropdownMenu } from "@/pages/admin/components/dropdown-menu"
import { ApplicationPriority } from "@/types/application/enums"
import { Checkbox, Circle } from "@chakra-ui/react"

export const ApplicationPriorityConfig = {
  [ApplicationPriority.PRIMARY]: {
    text: "Primary",
  },
  [ApplicationPriority.SECONDARY]: {
    text: "Secondary",
  },
  [ApplicationPriority.TERTIARY]: {
    text: "Tertiary",
  },
} as const

interface Props {
  selected: ApplicationPriority | null
  onSelect: (type: ApplicationPriority) => void
}

export const ApplicationPriorityDropdown = ({ selected, onSelect }: Props) => (
  <DropdownMenu
    title="Priority"
    options={ApplicationPriorityConfig}
    selectedKey={selected}
    onSelect={onSelect}
    showCheckbox
    renderCheckbox={(checked) => (
      <Checkbox
        variant="circular"
        size="lg"
        icon={<Circle size="50%" bg={checked ? "firma.main" : "transparent"} />}
        pointerEvents="none"
        isChecked={checked}
      />
    )}
  />
)
