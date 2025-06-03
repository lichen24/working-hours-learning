import { projectAPI } from "@/services/API/project"
import { Application } from "@/types/application/response"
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
  Text,
  Textarea,
  VStack,
  useToast,
} from "@chakra-ui/react"
import { useEffect, useState } from "react"

interface EditApplication {
  isOpen: boolean
  onClose: () => void
  application: Application
  onSave: (updatedApplication: any) => void
  usedPriorities: number[]
}

export const EditApplicationModal = ({
  isOpen,
  onClose,
  application,
  onSave,
  usedPriorities,
}: EditApplication) => {
  const [localApplication, setLocalApplication] = useState({
    // position: "",
    body: "",
    priority: 0,
  })
  const [openPositions, setOpenPositions] = useState<
    { id: string; role: string }[]
  >([])
  const [isLoading, setIsLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setIsLoading(true)
        const project = await projectAPI.getById(application.project.id)
        if (project && project.openPositionsOnProject) {
          setOpenPositions(project.openPositionsOnProject)
        } else {
          setOpenPositions([])
        }
      } catch (error) {
        console.error("Error fetching project details:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (isOpen) {
      setLocalApplication({
        // position: application.position || "",
        body: application.body || "",
        priority: application.priority || 0,
      })
      loadProjects()
    }
  }, [isOpen, application])

  const handleChange = (field: string, value: any) => {
    setLocalApplication((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSave = () => {
    const { /*position,*/ body, priority } = localApplication

    if (/*!position ||*/ !body || !priority) {
      toast({
        title: "Error",
        description: "All fields are required.",
        status: "error",
        duration: 2000,
        isClosable: true,
      })
      return
    }

    if (
      priority !== application.priority &&
      usedPriorities.includes(priority)
    ) {
      toast({
        title: "Priority Unavailable",
        description: "This priority is taken. Please choose another",
        status: "warning",
        duration: 2000,
        isClosable: true,
      })
      return
    }

    try {
      onSave({
        ...application,
        ...localApplication,
      })
      toast({
        title: "Application Updated",
        description: "The application was successfully updated.",
        status: "success",
        duration: 2000,
        isClosable: true,
      })
      onClose()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update the application.",
        status: "error",
        duration: 2000,
        isClosable: true,
      })
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent borderRadius="8px">
        <ModalHeader fontSize="40px" fontWeight="700">
          Apply for position
        </ModalHeader>
        <Text>{application.priority}</Text>
        {/* <Text>{application.position}</Text> */}
        <Text>{application.body}</Text>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4} align="stretch">
            <FormControl isRequired>
              <FormLabel fontWeight="700">Select Position</FormLabel>
              <Select
                placeholder="Select position"
                // value={localApplication.position}
                onChange={(e) => handleChange("position", e.target.value)}
                borderRadius="40px"
              >
                {openPositions.map((pos) => (
                  <option key={pos.id} value={pos.id}>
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
                <option value={1} disabled={application.priority === 1}>
                  High
                </option>
                <option value={2} disabled={application.priority === 2}>
                  Medium
                </option>
                <option value={3} disabled={application.priority === 3}>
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
