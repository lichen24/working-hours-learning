import { TextInput } from "@/components/text-input"
import { toastBaseConfig } from "@/config/toast"
import { AdminModal } from "@/pages/admin/components/admin-modal"
import { DropdownMenu } from "@/pages/admin/components/dropdown-menu"
import { roleAPI } from "@/services/API/role"
import { Box, useToast } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"
import { useEffect, useState } from "react"

interface Props {
  closeModal: (value: boolean) => void
}

interface DropdownMenuItem {
  text: string
  textColor?: string
}

export const CreateRoleModal = ({ closeModal }: Props) => {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [role, setRole] = useState("")
  const [type, setType] = useState("")
  const [roleTypes, setRoleTypes] = useState({})

  useEffect(() => {
    const getRoleTypes = async () => {
      try {
        const response = await roleAPI.getAllRoleTypes()
        const optionsRecord: Record<string, DropdownMenuItem> = response.reduce(
          (acc, type) => {
            acc[type.name] = { text: type.name }
            return acc
          },
          {} as Record<string, DropdownMenuItem>
        )
        setRoleTypes(optionsRecord)
      } catch (error) {
        console.error("Failed to get role types", error)
      }
    }
    getRoleTypes()
  }, [])

  const createRole = async () => {
    try {
      await roleAPI.create({
        name: role,
        type: type,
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
              options={roleTypes}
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
