import { TextInput } from "@/components/text-input"
import { toastBaseConfig } from "@/config/toast"
import { AdminModal } from "@/pages/admin/components/admin-modal"
import { roleAPI } from "@/services/API/role"
import { Box, useToast } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"

interface Props {
  closeModal: (value: boolean) => void
}

export const CreateRoleTypeModal = ({ closeModal }: Props) => {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [type, setType] = useState("")

  const createRoleType = async () => {
    try {
      await roleAPI.createType({
        name: type,
      })

      queryClient.invalidateQueries({
        queryKey: ["roles"],
      })
      closeModal(false)
      toast({
        ...toastBaseConfig.success,
        title: "Role Type created",
        description: "The role type has been created successfully",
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
              value={type}
              onChange={(e) => setType(e.target.value)}
              w="50%"
              isRequired
              mt="0"
            />
          </>
        }
        onSave={() => {
          createRoleType()
        }}
      />
    </Box>
  )
}
