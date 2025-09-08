import GraduateIcon from "@/assets/admin-graduate-icon.png"
import InspectIcon from "@/assets/admin-inspect-icon.png"
import { userAPI } from "@/services/API/user"
import { Student } from "@/types/user/response"
import { displayErrorToast } from "@/utils/toast-manager"
import { CheckIcon } from "@chakra-ui/icons"
import { Checkbox, Flex, Img, Switch, Td, Text, Tr } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useState } from "react"
import { StudentProfileModal } from "../../components/student-profile/student-profile-modal.tsx"
import { GraduateStudentsModal } from "./graduate-students-modal"

interface Props {
  students: Student[]
  selectedStudents: string[]
  setSelectedStudents: (ids: string[]) => void
}

// Table contents for active and inactive students
export const StudentTableContent = ({
  students,
  selectedStudents,
  setSelectedStudents,
}: Props) => {
  const [openGraduateModal, setOpenGraduateModal] = useState(false)
  const [studentId, setStudentId] = useState("")
  const [openProfileModal, setOpenProfileModal] = useState(false)
  const [studentProfile, setStudentProfile] = useState<Student>()

  // Update student availability when the switch is clicked
  const handleAvailabilitySwitch = async (
    studentId: string,
    availableStatus: boolean
  ) => {
    try {
      await userAPI.updateProfile(studentId, {
        isAvailable: availableStatus,
      })
    } catch (error) {
      displayErrorToast(error, null, {
        title: "Something went wrong",
        description:
          "Failed to update student availability, please try again later",
      })
    }
  }

  return (
    <>
      {students.map((student, index) => (
        <Tr
          key={student.id}
          bg={selectedStudents.includes(student.id) ? "shade.400" : "white"}
          border={
            selectedStudents.includes(student.id) ? "1px solid white" : "none"
          }
        >
          <Td>
            <Checkbox
              size="lg"
              variant="rounded"
              icon={<CheckIcon boxSize="70%" />}
              iconColor={
                selectedStudents.includes(student.id) ? "white" : "shade.500"
              }
              isChecked={selectedStudents.includes(student.id)}
              onChange={(e) => {
                const isChecked = e.target.checked

                // If checkbox is unchecked, remove the student ID from selection array
                setSelectedStudents(
                  isChecked
                    ? [...selectedStudents, student.id]
                    : selectedStudents.filter((id: string) => id !== student.id)
                )
              }}
            />
          </Td>
          <Td>{index + 1}</Td>
          <Td>
            <Link
              to={"/admin/students/$studentId"}
              params={{
                studentId: student.id,
              }}
            >
              {student.user?.firstName} {student.user?.lastName}
            </Link>
          </Td>
          <Td>{student.username}</Td>
          <Td>
            <Switch
              variant="green"
              defaultChecked={student.user?.isAvailable}
              onChange={(e) => {
                handleAvailabilitySwitch(student.id, e.target.checked)
              }}
            />
          </Td>
          <Td>{student.user?.studentProfile?.studyTrack?.fullName}</Td>
          <Td>
            {student.user?.coursesOnStudent.map((course, index) => (
              <Text key={index}>{course.course.name}</Text>
            ))}
          </Td>
          <Td>{student.user?.studentProfile?.graduationDate ? "Yes" : "No"}</Td>
          <Td>
            <Flex gap="10px">
              <Img
                onClick={() => {
                  setStudentProfile(student)
                  setOpenProfileModal(true)
                }}
                cursor="pointer"
                src={InspectIcon}
                alt="Inspect student icon"
                h="20px"
              />
              <Img
                src={GraduateIcon}
                alt="Graduate student icon"
                h="20px"
                cursor="pointer"
                onClick={() => {
                  setStudentId(student.id)
                  setOpenGraduateModal(true)
                }}
              />
            </Flex>
          </Td>
        </Tr>
      ))}

      {openProfileModal && (
        <StudentProfileModal
          closeModal={() => setOpenProfileModal(false)}
          studentData={studentProfile!}
        />
      )}

      {openGraduateModal && (
        <GraduateStudentsModal
          closeModal={() => setOpenGraduateModal(false)}
          studentId={studentId}
        />
      )}
    </>
  )
}

interface GraduatedStudentProps {
  students: Student[]
}

// Table contents for graduated students
export const GraduatedStudentTableContent = ({
  students,
}: GraduatedStudentProps) => {
  return students.map((student, index) => (
    <Tr key={student.id}>
      <Td>{index + 1}</Td>
      <Td>
        <Link
          to={"/admin/students/$studentId"}
          params={{
            studentId: student.id,
          }}
        >
          {student.user?.firstName} {student.user?.lastName}
        </Link>
      </Td>
      <Td>{student.username}</Td>
      <Td>{student.user?.studentProfile?.studyTrack?.fullName}</Td>
      <Td>
        Graduated on{" "}
        {new Date(
          student.user!.studentProfile!.graduationDate!
        ).toLocaleDateString("fi-FI")}
      </Td>
    </Tr>
  ))
}
