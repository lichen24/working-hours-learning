import { userAPI } from "@/services/API/user"
import { Student } from "@/types/user/response"
import { Checkbox, Flex, Img, Switch, Td, Text, Tr } from "@chakra-ui/react"
import GraduateIcon from "../../../../assets/admin-graduate-icon.png"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"

interface Props {
  students: Student[]
}

// Table contents for active and inactive students
export const StudentTableContent = ({ students }: Props) => {
  const handleAvailabilitySwitch = async (
    studentId: string,
    availableStatus: boolean
  ) => {
    try {
      await userAPI.updateProfile(studentId, {
        isAvailable: availableStatus,
      })
    } catch (error) {
      console.error("Error updating student availability:", error)
    }
  }

  return students.map((student) => (
    <Tr key={student.id}>
      <Td>
        <Checkbox />
      </Td>
      <Td>{student.id}</Td>
      <Td>
        {student.user?.firstName} {student.user?.lastName}
      </Td>
      <Td>{student.username}</Td>
      <Td>
        <Switch
          variant="green"
          defaultChecked={student.user?.isAvailable}
          onChange={(e) => {
            const studentId = student.id
            const availableStatus = e.target.checked
            handleAvailabilitySwitch(studentId, availableStatus)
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
          <Img src={InspectIcon} alt="Inspect student icon" h="20px" />
          <Img src={GraduateIcon} alt="Graduate student icon" h="20px" />
        </Flex>
      </Td>
    </Tr>
  ))
}

// Table contents for graduated students
export const GraduatedStudentTableContent = ({ students }: Props) => {
  return students.map((student) => (
    <Tr key={student.id}>
      <Td w="10px">
        <Checkbox />
      </Td>
      <Td>{student.id}</Td>
      <Td>
        {student.user?.firstName} {student.user?.lastName}
      </Td>
      <Td>{student.username}</Td>
      <Td>{student.user?.studentProfile?.graduationDate ? "Yes" : "No"}</Td>
    </Tr>
  ))
}
