import { courseAPI } from "@/services/API/course"
import { CourseCreatePayload } from "@/types/course/request"
import {
  Box,
  Button,
  Divider,
  Flex,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useToast,
} from "@chakra-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { FormProvider, useForm } from "react-hook-form"
import { CourseFormData } from "./modal/course-information-form"

interface Props {
  closeModal: (value: boolean) => void
}

export const CreateCourseModal = ({ closeModal }: Props) => {
  const queryClient = useQueryClient()
  const toast = useToast()
  const methods = useForm<CourseCreatePayload>({
    defaultValues: {
      name: "",
      isActive: true,
      requiredHours: null,
      startDate: null,
      endDate: null,
      priorityIndex: null,
    },
  })

  const createCourse = useMutation({
    mutationFn: async (data: CourseCreatePayload) => {
      if (data.startDate) {
        data.startDate = new Date(data.startDate).toISOString()
      }
      if (data.endDate) {
        data.endDate = new Date(data.endDate).toISOString()
      }
      const payload: CourseCreatePayload = {
        name: data.name,
        isActive: data.isActive,
        requiredHours: data.requiredHours,
        startDate: data.startDate,
        endDate: data.endDate,
        priorityIndex: data.priorityIndex,
      }
      return await courseAPI.create(payload)
    },
    onSuccess: () => {
      toast({
        title: "Course created successfully!",
        status: "success",
        duration: 2000,
        isClosable: true,
      })
      queryClient.invalidateQueries({ queryKey: ["courses"] })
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
    createCourse.mutate(data)
    closeModal(false)
  })

  return (
    <Modal isOpen={true} size="xl" onClose={() => closeModal(false)}>
      <ModalContent as={Flex} h="40vh" maxW="650px">
        <ModalHeader>Create a course</ModalHeader>
        <Divider ml={10} maxW="600px" />
        <ModalCloseButton
          color="firma.red"
          bg="white"
          borderColor="white"
          _hover="none"
          _active="none"
        />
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
              <Flex gap={12} flex="1">
                <CourseFormData />
              </Flex>
              <ModalFooter
                as={Flex}
                flexDir="column"
                gap={4}
                w="100%"
                mt="auto"
              >
                <Divider w="2xl" />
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
      </ModalContent>
    </Modal>
  )
}
