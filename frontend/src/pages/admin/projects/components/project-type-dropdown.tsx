import { ProjectType } from "@/types/project/enums"
import { Checkbox, Circle } from "@chakra-ui/react"
import { DropdownMenu } from "../../components/dropdown-menu"

const projectTypeConfig = {
  [ProjectType.INTERNAL]: {
    text: "Internal",
    textColor: "#8385A4",
  },
  [ProjectType.EXTERNAL]: {
    text: "External",
    textColor: "#8385A4",
  },
} as const

interface ProjectTypeDropdownProps {
  selected: ProjectType | null
  onSelect: (type: ProjectType) => void
}

export const ProjectTypeDropdown: React.FC<ProjectTypeDropdownProps> = ({
  selected,
  onSelect,
}: ProjectTypeDropdownProps) => (
  <DropdownMenu<ProjectType>
    title="Project Type"
    options={projectTypeConfig}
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
