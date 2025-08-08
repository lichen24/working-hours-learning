import { Loading } from "@/components/loading"
import { projectAPI } from "@/services/API/project"
import { roleAPI } from "@/services/API/role"
import { skillAPI } from "@/services/API/skill"
import { ProjectLanguage, ProjectStatus } from "@/types/project/enums"
import { ProjectCreatePayload } from "@/types/project/request"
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
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import dayjs from "dayjs"
import { useEffect, useState } from "react"
import { FormProvider, useForm } from "react-hook-form"
import { ProjectMemberSelection } from "./modal/pre-defined-members"
import { ProjectDetailsForm } from "./modal/project-details-form"
import { ProjectPositions } from "./modal/project-positions"

interface Props {
  closeModal: (value: boolean) => void
  projectId?: string
  title: string
}
export interface Members {
  userId: string
  roleId: string
}

export const ProjectModal = ({ closeModal, projectId, title }: Props) => {
  const [isLoading, setIsLoading] = useState(true)
  const [existingSkills, setExistingSkills] = useState([""])
  const [existingMembers, setExistingMembers] = useState<Members[]>([])

  const queryClient = useQueryClient()
  const toast = useToast()
  const methods = useForm<ProjectCreatePayload>({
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
      projectMembers: [],
      openPositionsOnProject: [],
    },
  })
  useEffect(() => {
    const getProjectData = async () => {
      if (projectId) {
        const project = await projectAPI.getById(projectId)
        setExistingSkills(project.skillsInProject.map((t) => t.id))
        setExistingMembers(
          project.projectMembers.map((t) => ({
            userId: t.userId,
            roleId: t.roles[0].id,
          }))
        )
        let applicationDeadline = undefined
        if (project.applicationDeadline) {
          applicationDeadline = dayjs(project.applicationDeadline).format(
            "YYYY-MM-DD"
          )
        }
        methods.reset({
          name: project.name,
          description: project.description,
          startDate: dayjs(project.startDate).format("YYYY-MM-DD"),
          deadLine: dayjs(project.deadLine).format("YYYY-MM-DD"),
          applicationDeadline: applicationDeadline,
          type: project.type,
          languages: project.languages.map((t) => {
            return t.lang as ProjectLanguage
          }),
          skills: project.skillsInProject.map((t) => t.id),
          isUnderNDA: project.isUnderNDA,
          status: project.status,
          projectOwner: project.projectOwner,
          projectMembers: project.projectMembers.map((member) => ({
            userId: member.userId,
            roleId: member.roles[0].id,
          })),
          openPositionsOnProject: project.openPositionsOnProject.map((t) => ({
            roleId: t.roleId,
            totalCount: t.totalCount,
            skills: t.skills.map((skill) => skill.id),
          })),
        })
      }
      setIsLoading(false)
    }

    getProjectData()
  }, [projectId, methods])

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
    mutationFn: async (data: ProjectCreatePayload) => {
      if (data.applicationDeadline) {
        data.applicationDeadline = new Date(
          data.applicationDeadline
        ).toISOString()
      }
      const payload: ProjectCreatePayload = {
        name: data.name,
        description: data.description,
        startDate: new Date(data.startDate).toISOString(),
        deadLine: new Date(data.deadLine).toISOString(),
        applicationDeadline: data.applicationDeadline,
        type: data.type,
        isUnderNDA: data.isUnderNDA,
        status: data.status,
        projectOwner: data.projectOwner,
        languages: data.languages ?? [],
        skills: data.skills ?? [],
        projectMembers: data.projectMembers ?? [],
        openPositionsOnProject: data.openPositionsOnProject.map((pos) => ({
          roleId: pos.roleId,
          count: Number(pos.totalCount),
          skills: pos.skills,
        })),
      }
      if (projectId) {
        return await projectAPI.updateById(projectId, payload)
      } else {
        return await projectAPI.create(payload)
      }
    },
    onSuccess: () => {
      toast({
        title: `Project created successfully!`,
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
  const handleSubmit = methods.handleSubmit(
    (data) => {
      createProject.mutate(data)
      closeModal(false)
    },
    (errors) => {
      console.log("Validation errors:", errors)
    }
  )

  return (
    <Modal isOpen={true} size="full" onClose={() => closeModal(false)}>
      <ModalContent as={Flex} h="100vh" maxW="1920px">
        <>
          <ModalHeader>{title}</ModalHeader>
          <Divider ml={10} maxW="600px" />
          {isLoading ? (
            <Loading />
          ) : (
            <>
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
                      <ProjectDetailsForm
                        skills={skills}
                        existingSkills={existingSkills}
                      />
                      <ProjectMemberSelection
                        roles={roles}
                        existingMembers={existingMembers}
                      />
                      <ProjectPositions roles={roles} skills={skills} />
                    </Flex>
                  </ModalBody>
                  <ModalFooter
                    bg="white"
                    position="sticky"
                    as={Flex}
                    bottom="0"
                    flexDir="column"
                    gap={4}
                    w="100%"
                    mt="auto"
                  >
                    <Divider w="2xl" />
                    <Flex gap={12} flex="1">
                      <Button type="submit">Save</Button>
                      <Button variant="white" onClick={() => closeModal(false)}>
                        Cancel
                      </Button>
                    </Flex>
                  </ModalFooter>
                </Box>
              </FormProvider>
            </>
          )}
        </>
      </ModalContent>
    </Modal>
  )
}
