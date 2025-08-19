/* eslint-disable react/prop-types */
import { ProjectStatus } from "@/types/project/enums"
import { CheckIcon } from "@chakra-ui/icons"
import { Checkbox } from "@chakra-ui/react"
import { DropdownMenu } from "../../components/dropdown-menu"
import { projectStatusDropdownSetup } from "./project-status-dropdown-setup"

export interface ProjectStatusDropdownProps {
  selected: ProjectStatus[]
  onSelect: (statuses: ProjectStatus[]) => void
}

export const ProjectStatusDropdown: React.FC<ProjectStatusDropdownProps> = ({
  selected,
  onSelect,
}) => {
  const handleSelect = (status: ProjectStatus) => {
    if (selected.includes(status)) {
      onSelect(selected.filter((s) => s !== status))
    } else {
      onSelect([...selected, status])
    }
  }

  return (
    <DropdownMenu<ProjectStatus>
      title="Status"
      options={projectStatusDropdownSetup}
      selectedKeys={selected}
      onSelect={handleSelect}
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
      closeOnSelect={false}
    />
  )
}
