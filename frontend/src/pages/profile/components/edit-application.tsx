import { toastBaseConfig } from "@/config/toast"
import { projectAPI } from "@/services/API/project"
import { ApplicationUpdatePayload } from "@/types/application/request"
import { Application } from "@/types/application/response"
import { OpenPositionOnProject } from "@/types/project/response"
import { displayErrorToast } from "@/utils/toast-manager"
import {
  Button,
  FormControl,
  FormLabel,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  Textarea,
  VStack,
  useToast,
} from "@chakra-ui/react"
import { useEffect, useState } from "react"

interface EditApplication {
  isOpen: boolean
  onClose: () => void
  application: Application
  onSave: (id: string, updatedApplication: ApplicationUpdatePayload) => void
  usedPriorities: number[]
}

/*
TODO: this page needs to be refactored

- there are styling issues
*/
export const EditApplicationModal = ({
  isOpen,
  onClose,
  application,
  onSave,
  usedPriorities,
}: EditApplication) => {
  const toast = useToast()

  const [localApplication, setLocalApplication] = useState({
    roleId: "",
    body: "",
    priority: 0,
  })
  const [openPositions, setOpenPositions] = useState<OpenPositionOnProject[]>(
    []
  )

  useEffect(() => {
    const loadProject = async () => {
      try {
        const project = await projectAPI.getById(application.project.id)
        setOpenPositions(project.openPositionsOnProject)
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load project, please refresh the page to try again",
        })
      }
    }

    if (isOpen) {
      setLocalApplication({
        roleId: application.role.id || "",
        body: application.body || "",
        priority: application.priority || 0,
      })
      loadProject()
    }
  }, [isOpen, application])

  const handleChange = (field: string, value: unknown) => {
    console.log("field and value: ", field, value)
    setLocalApplication((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSave = () => {
    const { roleId, body, priority } = localApplication

    if (!roleId || !body || priority > 2 || priority < 0) {
      toast({
        ...toastBaseConfig.error,
        title: "Incomplete form",
        description: "Please fill in all required fields",
      })
      return
    }

    if (
      priority !== application.priority &&
      usedPriorities.includes(priority)
    ) {
      toast({
        ...toastBaseConfig.error,
        title: "Priority unavailable",
        description:
          "This priority is already taken, please choose a different one",
      })
      return
    }

    onSave(application.id, localApplication)

    toast({
      ...toastBaseConfig.success,
      title: "Application updated",
      description: "The application was updated successfully",
    })

    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent borderRadius="8px">
        <ModalHeader fontSize="40px" fontWeight="700">
          Apply for position
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4} align="stretch">
            <FormControl isRequired>
              <FormLabel fontWeight="700">Select Position</FormLabel>
              <Select
                value={localApplication.roleId}
                onChange={(e) => handleChange("roleId", e.target.value)}
                borderRadius="40px"
              >
                {openPositions.map((pos) => (
                  <option key={pos.roleId} value={pos.roleId}>
                    {pos.role}
                  </option>
                ))}
              </Select>
            </FormControl>
            <FormControl isRequired>
              <FormLabel fontWeight="700">Write Your Application</FormLabel>
              <Textarea
                placeholder="Write your application..."
                value={localApplication.body}
                onChange={(e) => handleChange("body", e.target.value)}
              />
            </FormControl>
            <FormControl isRequired>
              <FormLabel color="gray.500">Select Wish Priority</FormLabel>
              <Select
                placeholder="Priority list"
                value={localApplication.priority}
                onChange={(e) =>
                  handleChange("priority", Number(e.target.value))
                }
                borderRadius="40px"
              >
                <option value={2} disabled={application.priority === 2}>
                  High
                </option>
                <option value={1} disabled={application.priority === 1}>
                  Medium
                </option>
                <option value={0} disabled={application.priority === 0}>
                  Low
                </option>
              </Select>
            </FormControl>
          </VStack>
        </ModalBody>
        <ModalFooter mr="auto">
          <Button
            colorScheme="firma.main"
            mr={3}
            onClick={handleSave}
            width="120px"
          >
            Submit
          </Button>
          <Button
            backgroundColor="white"
            color="firma.main"
            onClick={onClose}
            width="120px"
          >
            Cancel
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
