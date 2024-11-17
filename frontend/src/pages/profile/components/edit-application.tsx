import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Select,
} from "@chakra-ui/react"
import { useState } from "react"
interface EditApplicationPopupProps {
  isOpen: boolean
  onClose: () => void
  application: {
    position?: string
    body?: string
    priority?: number
  }
  onSave: (updatedApplication: any) => void
}

export const EditApplicationPopup = ({
  isOpen,
  onClose,
  application,
  onSave,
}: EditApplicationPopupProps) => {
  const [position, setPosition] = useState(application.position || "")
  const [body, setBody] = useState(application.body || "")
  const [priority, setPriority] = useState(application.priority || 0)

  const handleSave = () => {
    onSave({ ...application, position, body, priority })
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Edit Application</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <FormControl isRequired>
            <FormLabel>Select Position</FormLabel>
            <Input
              placeholder="Position name"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            />
          </FormControl>
          <FormControl mt={4} isRequired>
            <FormLabel>Write Your Application</FormLabel>
            <Textarea
              placeholder="Write your application..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </FormControl>
          <FormControl mt={4} isRequired>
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
        </ModalBody>
        <ModalFooter>
          <Button colorScheme="blue" mr={3} onClick={handleSave}>
            Save
          </Button>
          <Button onClick={onClose}>Cancel</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
