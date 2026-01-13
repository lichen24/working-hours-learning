import { useAuth } from "@/hooks/use-auth"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { courseAPI } from "@/services/API/course"
import type { Course, UsersCourses } from "@/types/course/response"
import { displayErrorToast } from "@/utils/toast-manager"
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
  Text,
} from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { CourseDropDown } from "./course-dropdown"
import { UsersCourseList } from "./course-list"

interface Props {
  title: string
  openModal: (value: boolean) => void
  w?: string
  center?: boolean
}
export const CourseModal = ({ title, openModal, center = true }: Props) => {
  const [courses, setCourses] = useState<Course[]>([])
  const [usersCourses, setUsersCourses] = useState<UsersCourses[]>([])
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [selectedCourseId, setSelectedCourseId] = useState<string>("")
  const selectedCourse = courses.find((c) => c.id === selectedCourseId)

  const { user } = useAuth()
  const userId = user?.id

  useEffect(() => {
    const fetchUserCourses = async () => {
      try {
        if (!userId) return
        const courseResponse = await courseAPI.getAll()
        const activeCourses = courseResponse.data.filter(
          (course) => course.isActive === true
        )
        const userCourseData = await courseAPI.getByUserId(userId)
        setCourses(activeCourses)
        setUsersCourses(userCourseData)
      } catch (err) {
        console.error("Failed to get courses:", err)
      }
    }
    fetchUserCourses()
  }, [userId])

  const handleSaveClick = () => {
    setIsConfirmOpen(true)
  }
  const handleConfirmedSave = async () => {
    try {
      if (!userId) return
      await courseAPI.addStudent(selectedCourseId, userId)
      setIsConfirmOpen(false)
      openModal(false)
    } catch (error) {
      displayErrorToast(error, null)
    }
  }
  return (
    <Modal
      isOpen={true}
      size="xs"
      onClose={() => openModal(false)}
      isCentered={center}
    >
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent
        borderRadius="20px"
        maxW="680px"
        p="20px"
        maxH="80vh"
        overflowY="auto"
      >
        <ModalHeader w="100%" textAlign="center">
          <ModalCloseButton
            bg="#EA3C3C"
            border="0"
            color="white"
            _hover={{ boxShadow: "0 1px 5px #EA3C3C" }}
            _focus={{ bg: "#EA3C3C" }}
          />
          <Heading fontSize="30px" lineHeight="40px" color="firma.main">
            {title}
          </Heading>
          <Divider my="15px" />
        </ModalHeader>

        <ModalBody justifyContent="left" display="flex">
          <Flex>
            <UsersCourseList usersCourses={usersCourses} />
          </Flex>
          <Flex ml={10} mt={2} flexDirection="column">
            <Text fontWeight="bold">Choose a new course to join</Text>
            <CourseDropDown
              courses={courses}
              usersCourses={usersCourses}
              selectedCourseId={selectedCourseId}
              setSelectedCourseId={setSelectedCourseId}
            />
          </Flex>
        </ModalBody>

        <ModalFooter justifyContent="center" flexDirection="column">
          <Divider />
          <Box mt="10px">
            <Button
              colorScheme="firma.main"
              mr={3}
              width="120px"
              onClick={handleSaveClick}
            >
              Save
            </Button>
            <Button
              w="120px"
              h="48px"
              variant="white"
              onClick={() => openModal(false)}
            >
              Cancel
            </Button>
          </Box>
        </ModalFooter>
        {isConfirmOpen && selectedCourse && (
          <ConfirmationModal
            title="Confirm Course Change"
            action="join"
            subject={`${selectedCourse.name} course`}
            color="blue.500"
            closeModal={() => setIsConfirmOpen(false)}
            onSave={handleConfirmedSave}
          />
        )}
      </ModalContent>
    </Modal>
  )
}
