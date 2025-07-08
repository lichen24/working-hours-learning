import { Checkbox } from "@chakra-ui/react"
import { DropdownMenu } from "../../components/dropdown-menu"
import { CheckIcon } from "@chakra-ui/icons"
import { ProjectStatus } from "@/types/project/enums"

export const projectStatusDropdownSetup = {
  [ProjectStatus.ONGOING]: { textColor: "#2F953F", text: "Ongoing" },
  [ProjectStatus.COMPLETED]: { textColor: "#8385A4", text: "Completed" },
  [ProjectStatus.UPCOMING]: { textColor: "#6473FF", text: "Upcoming" },
} as const

interface ProjectStatusDropdownProps {
  selected: ProjectStatus | null
  onSelect: (status: ProjectStatus) => void
}

export const ProjectStatusDropdown: React.FC<ProjectStatusDropdownProps> = ({
  selected,
  onSelect,
}) => (
  <DropdownMenu<ProjectStatus>
    title="Status"
    options={projectStatusDropdownSetup}
    selectedKey={selected}
    onSelect={onSelect}
    showCheckbox
    renderCheckbox={(checked) => (
      <Checkbox
        isChecked={checked}
        size="lg"
        icon={<CheckIcon boxSize="70%" />}
        iconColor={checked ? "white" : "shade.500"}
        pointerEvents="none"
      />
    )}
  />
)
