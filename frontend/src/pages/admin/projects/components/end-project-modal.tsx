import { TextInput } from "@/components/text-input"
import { projectAPI } from "@/services/API/project"
import { Button, Flex, Text, useToast } from "@chakra-ui/react"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { AdminModal } from "../../components/admin-modal"
import { ConfirmationModal } from "../../components/confirmation-modal"

interface Props {
  projectId: string
  closeModal: (value: boolean) => void
}

interface EndProjectForm {
  endDate: string
}

export const EndProjectModal = ({ projectId, closeModal }: Props) => {
  const { control, setValue, getValues, watch } = useForm<EndProjectForm>({
    defaultValues: {
      endDate: "",
    },
  })

  const endDate = watch("endDate")

  const toast = useToast()

  const [openConfirmation, setOpenConfirmation] = useState(false)

  const handleEnd = () => {
    const formData = getValues()
    try {
      projectAPI.updateById(projectId, {
        endDate: new Date(formData.endDate).toISOString(),
      })

      toast({
        title: "Project ended",
        description: "The project has been ended successfully",
        status: "success",
        duration: 5000,
        isClosable: true,
      })
      setOpenConfirmation(false)
      closeModal(false)
    } catch (error) {
      console.error("Failed to end project:", error)
      toast({
        title: "Error",
        description: "Failed to end the project. Please try again later.",
        status: "error",
        duration: 5000,
        isClosable: true,
      })
    }
  }

  const setToday = () => {
    const today = new Date().toISOString().split("T")[0]
    setValue("endDate", today)
  }

  return (
    <AdminModal
      closeModal={closeModal}
      heading="End Project"
      onSave={() => setOpenConfirmation(true)}
      isDisabled={!endDate}
      modalContent={
        <Flex direction="column" gap={4}>
          <Text fontSize="sm" color="gray.600">
            Choose the project end date
          </Text>

          <Controller
            name="endDate"
            control={control}
            rules={{ required: "End date is required" }}
            render={({ field }) => (
              <Flex gap={4} alignItems="flex-end">
                <TextInput
                  label="End Date"
                  placeholder="DD/MM/YYYY"
                  type="date"
                  isRequired
                  value={field.value}
                  onChange={field.onChange}
                  borderRadius="2xl"
                />
                <Button onClick={setToday} variant="white">
                  Today
                </Button>
              </Flex>
            )}
          />
          {openConfirmation && (
            <ConfirmationModal
              closeModal={setOpenConfirmation}
              onSave={handleEnd}
              title="End project"
              action="end"
              subject="this project on the selected date"
            />
          )}
        </Flex>
      }
    />
  )
}
