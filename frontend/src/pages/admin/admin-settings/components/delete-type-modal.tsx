import { toastBaseConfig } from "@/config/toast"
import { AdminModal } from "@/pages/admin/components/admin-modal"
import { DropdownMenu } from "@/pages/admin/components/dropdown-menu"
import { roleAPI } from "@/services/API/role"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box, useToast } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"

interface Props {
  closeModal: (value: boolean) => void
}

interface DropdownMenuItem {
  text: string
  textColor?: string
}

export const DeleteRoleTypeModal = ({ closeModal }: Props) => {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [type, setType] = useState("")

  const {
    data: roleTypesData,
    isError,
    error,
  } = useQuery({
    queryKey: ["roleTypes"],
    queryFn: () => roleAPI.getAllRoleTypes(),
  })

  const roleTypes: Record<string, DropdownMenuItem> = (
    roleTypesData ?? []
  ).reduce(
    (acc, type) => {
      acc[type.name] = { text: type.name }
      return acc
    },
    {} as Record<string, DropdownMenuItem>
  )

  useEffect(() => {
    if (isError && error) {
      displayErrorToast(error, null, {
        title: "Something went wrong",
        description:
          "Failed to load role types. Please refresh the page to try again.",
      })
    }
  }, [isError, error])

  const deleteRoleType = async () => {
    try {
      await roleAPI.deleteType(type, { name: type })

      queryClient.invalidateQueries({
        queryKey: ["roles"],
      })
      closeModal(false)
      toast({
        ...toastBaseConfig.success,
        title: "Role type removed ",
        description: "The role type has been removed successfully",
      })
    } catch (error) {
      console.error("Error deleting role type: ", error)
    }
  }

  return (
    <Box>
      <AdminModal
        closeModal={() => closeModal(false)}
        heading="Delete Role Type"
        contentGap="1.5rem"
        mb="1rem"
        px="1%"
        h="30rem"
        modalContent={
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
        }
        onSave={() => {
          deleteRoleType()
        }}
      />
    </Box>
  )
}
