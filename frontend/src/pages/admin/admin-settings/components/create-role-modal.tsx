import { toastBaseConfig } from "@/config/toast"
import { AdminModal } from "@/pages/admin/components/admin-modal"
import { DropdownMenu } from "@/pages/admin/components/dropdown-menu"
import { TextInput } from "@/pages/admin/components/text-input"
import { roleAPI } from "@/services/API/role"
import { RoleType } from "@/types/role/enums"
import { Box, useMediaQuery, useToast } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"

interface Props {
  closeModal: (value: boolean) => void
}

const roleTypeConfig = {
  [RoleType.SM]: { text: "Scrum master" },
  [RoleType.DEVELOPER]: { text: "Developer" },
  [RoleType.DESIGNER]: { text: "Designer" },
  [RoleType.MENTOR]: { text: "Mentor" },
  [RoleType.SOME]: { text: "Some" },
  [RoleType.MARKETING]: { text: "Marketing" },
  [RoleType.QA]: { text: "Quality assurance" },
}

export const CreateRoleModal = ({ closeModal }: Props) => {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [isBigScreen] = useMediaQuery("(min-width: 1920px)")
  const [role, setRole] = useState("")
  const [type, setType] = useState<RoleType>()

  const createRole = async () => {
    try {
      await roleAPI.create({
        name: role,
        type: type!,
      })

      queryClient.invalidateQueries({
        queryKey: ["roles"],
      })
      closeModal(false)
      toast({
        ...toastBaseConfig.success,
        title: "Role created",
        description: "The role has been created successfully",
      })
    } catch (error) {
      console.error("Error creating role: ", error)
    }
  }

  return (
    <Box>
      <AdminModal
        closeModal={() => closeModal(false)}
        heading="Add Role"
        contentGap="1.5rem"
        size={isBigScreen ? "4xl" : "2xl"}
        mb="1rem"
        px="1%"
        modalContent={
          <>
            <TextInput
              placeholder="Enter Role Name"
              type="text"
              label="Role Name"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              w="50%"
              isRequired
              mt="0"
            />

            <DropdownMenu
              options={roleTypeConfig}
              selectedKey={type}
              onSelect={(type) => setType(type)}
              bg="gray.50"
              label="Role Type"
              labelOnTop
              required
              borderRadius="2xl"
              w="50%"
              matchWidth
              closeOnSelect
            />
          </>
        }
        onSave={() => {
          createRole()
        }}
        isDisabled={role.trim() && type ? false : true}
      />
    </Box>
  )
}
