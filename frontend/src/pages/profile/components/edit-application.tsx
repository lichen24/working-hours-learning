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
  Select,
  VStack,
} from "@chakra-ui/react"
import { useState } from "react"

interface EditApplicationPopupProps {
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
  }
  onSave: (updatedApplication: any) => void
}

export const EditApplicationPopup = ({
  isOpen,
  onClose,
  application,
  onSave,
}: EditApplicationPopupProps) => {
  // const project = Route.useLoaderData()
  const [position, setPosition] = useState(application.position || "")
  const [body, setBody] = useState(application.body || "")
  const [priority, setPriority] = useState(application.priority || 0)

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
            <FormControl isRequired>
              <FormLabel>Select Position</FormLabel>
              <Select
                placeholder="Select position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
              >
                <option value={1}>Front-end developer</option>
                <option value={2}>Back-end developer</option>
                <option value={3}>Project manager</option>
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
                <option value={7}>{application.applicant.firstName}</option>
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
