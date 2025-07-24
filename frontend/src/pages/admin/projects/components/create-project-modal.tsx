import { roleAPI } from "@/services/API/role"
import { projectAPI } from "@/services/API/project"
import { skillAPI } from "@/services/API/skill"
import { ProjectStatus } from "@/types/project/enums"
import { ProjectCreatePayload } from "@/types/project/request"
import {
  useToast,
  Button,
  Divider,
  Flex,
  Box,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@chakra-ui/react"
import { FormProvider, useForm } from "react-hook-form"
import { ProjectMemberSelection } from "./modal/pre-defined-members"
import { ProjectDetailsForm } from "./modal/project-details-form"
import { ProjectPositions } from "./modal/project-positions"
import {
  useQueryClient,
  useMutation,
  useQuery,
  keepPreviousData,
} from "@tanstack/react-query"

interface Props {
  closeModal: (value: boolean) => void
}
interface CreateProjectForm extends ProjectCreatePayload {
  projectOwner: string
  members: { name: string; roleId: string }[]
  positions: { roleId: string; roleCount: number }[]
  skills: string[]
}

export const CreateProjectModal = ({ closeModal }: Props) => {
  const queryClient = useQueryClient()
  const toast = useToast()
  const methods = useForm<CreateProjectForm>({
    defaultValues: {
      name: "",
      description: "",
      startDate: "",
      deadLine: "",
      type: undefined,
      languages: [],
      skills: [],
      isUnderNDA: false,
      status: ProjectStatus.UPCOMING,
      projectOwner: "",
    },
  })

  const { data: rolesResponse } = useQuery({
    queryKey: ["roles"],
    queryFn: () => roleAPI.getAll(),
    placeholderData: keepPreviousData,
  })

  const { data: skillsResponse } = useQuery({
    queryKey: ["skills"],
    queryFn: () => skillAPI.getAll(),
    placeholderData: keepPreviousData,
  })

  const roles = rolesResponse?.data ?? []
  const skills = skillsResponse?.data ?? []

  const createProject = useMutation({
    mutationFn: async (data: CreateProjectForm) => {
      const payload: ProjectCreatePayload = {
        name: data.name,
        description: data.description,
        startDate: new Date(data.startDate).toISOString(),
        deadLine: new Date(data.deadLine).toISOString(),
        type: data.type,
        languages: [],
        skills: data.skills,
        isUnderNDA: data.isUnderNDA,
        status: data.status,
        projectOwner: data.projectOwner,
      }
      return await projectAPI.create(payload)
    },
    onSuccess: () => {
      toast({
        title: "Project created successfully!",
        status: "success",
        duration: 2000,
        isClosable: true,
      })
      queryClient.invalidateQueries({ queryKey: ["projects"] })
    },
    onError: (error) => {
      toast({
        title: "Project creation failed!",
        description: error.message || "Something went wrong. Try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      })
    },
  })
  const handleSubmit = methods.handleSubmit((data) => {
    // TODO: HANDLE THE project members thingie
    createProject.mutate(data)
    closeModal(false)
  })

  return (
    <Modal isOpen={true} size="full" onClose={() => closeModal(false)}>
      <ModalContent as={Flex} h="100vh" maxW="1920px">
        <ModalHeader>Create Project</ModalHeader>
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
                <ProjectDetailsForm skills={skills} />
                <ProjectMemberSelection roles={roles} />
                <ProjectPositions roles={roles} />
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
