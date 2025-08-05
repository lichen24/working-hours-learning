import { projectAPI } from "@/services/API/project"
import { AssignApplicationDeadline } from "@/types/project/request"
import {
  Box,
  Button,
  Divider,
  Flex,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useToast,
} from "@chakra-ui/react"
import { useMutation } from "@tanstack/react-query"
import { Controller, FormProvider, useForm } from "react-hook-form"
import { TextInput } from "../../components/text-input"

interface Props {
  closeModal: (value: boolean) => void
}

export const SetApplicationDeadlineModal = ({ closeModal }: Props) => {
  const toast = useToast()
  const methods = useForm<AssignApplicationDeadline>({
    defaultValues: {
      applicationDeadline: "",
    },
  })

  const assignDeadline = useMutation({
    mutationFn: async (data: AssignApplicationDeadline) => {
      if (data.applicationDeadline) {
        data.applicationDeadline = new Date(
          data.applicationDeadline
        ).toISOString()
      }

      const payload: AssignApplicationDeadline = {
        applicationDeadline: data.applicationDeadline,
      }
      await projectAPI.assignProjectApplicationDeadline(payload)
    },
    onSuccess: () => {
      toast({
        title: "Course created successfully!",
        status: "success",
        duration: 2000,
        isClosable: true,
      })
    },
    onError: (error) => {
      toast({
        title: "Course creation failed!",
        description: error.message || "Something went wrong. Try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      })
    },
  })

  const handleSubmit = methods.handleSubmit((data) => {
    assignDeadline.mutate(data)
    closeModal(false)
  })

  return (
    <Modal isOpen={true} size="l" onClose={() => closeModal(false)}>
      <ModalContent as={Flex} maxH="100vh" maxW="600px">
        <ModalHeader>Set Application Deadline for projects</ModalHeader>
        <Divider ml={10} maxW="550px" />
        <Flex gap={6} maxW="md">
          <FormProvider {...methods}>
            <Box
              as="form"
              h="100%"
              flex="1"
              display="flex"
              flexDir="column"
              onSubmit={handleSubmit}
            >
              <ModalBody
                h="100%"
                overflowY="auto"
                flex="1"
                p={4}
                display="flex"
                flexDir="column"
              >
                <Controller
                  name="applicationDeadline"
                  render={({ field }) => (
                    <TextInput
                      label="Application deadline"
                      placeholder="YYYY-MM-DD"
                      type="date"
                      value={field.value ?? ""}
                      onChange={field.onChange}
                      borderRadius="2xl"
                    />
                  )}
                />
                <ModalFooter
                  as={Flex}
                  flexDir="column"
                  gap={4}
                  w="100%"
                  mt="auto"
                >
                  <Divider w="l" />
                  <Flex>
                    <Button type="submit">Save</Button>
                    <Button variant="white" onClick={() => closeModal(false)}>
                      Cancel
                    </Button>
                  </Flex>
                </ModalFooter>
              </ModalBody>
            </Box>
          </FormProvider>
        </Flex>
      </ModalContent>
    </Modal>
  )
}
