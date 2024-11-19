import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  FormControl,
  FormLabel,
  Textarea,
  Text,
  Select,
  VStack,
} from "@chakra-ui/react"
import { useState, useEffect } from "react"

import { getProjectById } from "../../../../src/services/API/project"

interface EditApplication {
  isOpen: boolean
  onClose: () => void
  application: {
    position?: string
    body?: string
    priority?: number
    status?: string
    applicant: {
      id: string
      firstName: string
      lastName: string
      email: string
      bio: string
    }
    role: {
      id: string
      name: string
      type: string
    }
    project: {
      id: string
      name: string
    }
  }
  onSave: (updatedApplication: any) => void
}

export const EditApplicationModal = ({
  isOpen,
  onClose,
  application,
  onSave,
}: EditApplication) => {
  const [position, setPosition] = useState(application.position || "")
  const [body, setBody] = useState(application.body || "")
  const [priority, setPriority] = useState(application.priority || 0)
  const [openPositions, setOpenPositions] = useState<
    { id: string; role: string }[]
  >([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setIsLoading(true)
        const project = await getProjectById(application.project.id)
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
      loadProjects()
    }
  }, [isOpen, application.project.id])

  const handleSave = () => {
    onSave({
      ...application,
      position,
      body,
      priority,
    })
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Edit Application</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4} align="stretch">
            <Text fontSize="md" fontWeight="bold">
              Open Positions:
            </Text>
            <FormControl isRequired>
              <FormLabel>Select Position</FormLabel>
              <Select
                placeholder="Select position"
                value={position}
                onChange={(e) => setPosition(e.target.value)} // Update selected position
              >
                {openPositions.map((pos) => (
                  <option key={pos.id} value={pos.id}>
                    {pos.role}
                  </option>
                ))}
              </Select>
            </FormControl>
            <FormControl isRequired>
              <FormLabel>Write Your Application</FormLabel>
              <Textarea
                placeholder="Write your application..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>Select Wish Priority</FormLabel>
              <Select
                placeholder="Priority list"
                value={priority}
                onChange={(e) => setPriority(Number(e.target.value))}
              >
                <option value={1}>High</option>
                <option value={2}>Medium</option>
                <option value={3}>Low</option>
              </Select>
            </FormControl>
          </VStack>
        </ModalBody>
        <ModalFooter>
          <Button colorScheme="firma.main" mr={3} onClick={handleSave}>
            Save
          </Button>
          <Button backgroundColor="white" color="firma.main" onClick={onClose}>
            Cancel
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
