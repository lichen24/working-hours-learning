import { userAPI } from "@/services/API/user"
import { Privilege } from "@/types/user/enums"
import { UserTeacherCreatePayload } from "@/types/user/request"
import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
} from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { EditTeacherModal } from "./edit-confirm-modal"
import { InputField } from "./input-field"
import { Teacher } from "./teacher-table"

interface CreateTeacherModalProps {
  isOpen: boolean
  teacher?: Teacher | null
  onClose: () => void
  onSave: (payload: UserTeacherCreatePayload) => void | Promise<void>
}

const roleOptions = Object.values(Privilege)

export const CreateTeacherModal = ({
  isOpen,
  teacher,
  onClose,
  onSave,
}: CreateTeacherModalProps) => {
  // Pre-fill fields if editing
  const [firstName, setFirstName] = useState(
    teacher?.user?.user.firstName || ""
  )
  const [lastName, setLastName] = useState(teacher?.user?.user.lastName || "")
  const [email, setEmail] = useState(
    teacher?.user?.user.account?.username || ""
  )
  const [role, setRole] = useState<Privilege>(
    teacher?.user?.user.account.privilege || Privilege.TEACHER
  )
  const [showRoleChangeConfirm, setShowRoleChangeConfirm] = useState(false)

  useEffect(() => {
    setFirstName(teacher?.user?.user.firstName || "")
    setLastName(teacher?.user?.user.lastName || "")
    setEmail(teacher?.user?.user.account?.username || "")
    setRole(teacher?.user?.user.account.privilege || Privilege.TEACHER)
  }, [teacher])

  const handleSave = async () => {
    // If editing and role has changed, show confirmation modal
    if (
      teacher &&
      teacher.user?.user.id &&
      role !== teacher.user?.user.account.privilege
    ) {
      setShowRoleChangeConfirm(true)
      return
    }

    const payload: UserTeacherCreatePayload = {
      firstName,
      lastName,
      email,
      privilege: role,
    }

    if (teacher && teacher.user?.user.id) {
      await userAPI.updateTeacher(teacher.user.user.id, payload)
    } else {
      await userAPI.createTeacher(payload)
    }
    onSave(payload)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent borderRadius="none" maxW="700px" p="20px">
        <ModalHeader mt="30px">
          <ModalCloseButton
            m="30px 20px 0 0"
            bg="#EA3C3C"
            border="0"
            color="white"
            _hover={{ boxShadow: "0 1px 5px #EA3C3C" }}
            _focus={{ bg: "#EA3C3C" }}
          />
          <Heading fontSize="30px" lineHeight="40px">
            {teacher ? "Edit Teacher" : "Create Teacher"}
          </Heading>
          <Divider my="15px" />
        </ModalHeader>

        <ModalBody>
          <Flex gap="25px">
            <InputField
              placeholder="Enter First Name"
              type="text"
              label="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <InputField
              placeholder="Enter Last Name"
              type="text"
              label="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </Flex>
          <InputField
            placeholder="Enter Email Address"
            type="email"
            label="Email"
            width="610px"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Flex direction="column" gap="16px" mt="2px">
            <Box>
              <label
                style={{ fontWeight: 600, marginBottom: 4, display: "block" }}
              >
                Role
              </label>
              <Select
                placeholder="Select Role"
                width="610px"
                value={role}
                onChange={(e) => setRole(e.target.value as Privilege)}
              >
                {roleOptions.map((roleOption) => (
                  <option key={roleOption} value={roleOption}>
                    {roleOption}
                  </option>
                ))}
              </Select>
            </Box>
          </Flex>
        </ModalBody>

        <ModalFooter>
          <Flex w="100%" justify="center" gap={3}>
            <Button
              colorScheme="blue"
              variant="solid"
              onClick={handleSave}
              isDisabled={!firstName || !lastName || !email || !role}
            >
              Save
            </Button>
            <Button colorScheme="blue" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </Flex>
        </ModalFooter>
        {showRoleChangeConfirm && (
          <EditTeacherModal
            isOpen={showRoleChangeConfirm}
            onClose={() => setShowRoleChangeConfirm(false)}
            onEdit={async () => {
              if (!teacher?.user?.user.id) return
              const payload: UserTeacherCreatePayload = {
                firstName,
                lastName,
                email,
                privilege: role,
              }
              await userAPI.updateTeacher(teacher.user.user.id, payload)
              setShowRoleChangeConfirm(false)
              onSave(payload)
            }}
          />
        )}
      </ModalContent>
    </Modal>
  )
}
