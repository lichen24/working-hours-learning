import { Img, Text, Tr, Td, Flex, Checkbox, Switch } from "@chakra-ui/react"
import { useState, useEffect } from "react"
import { getStudents } from "@/services/API/admin.ts"
import { Student } from "@/types/admin.ts"
import { updateStudentProfile } from "./../../../../services/API/admin.ts"
import GraduateIcon from "../../../../assets/admin-graduate-icon.png"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"

interface Props {
  studentStatus: string
}

// Table contents for active and inactive students
export const StudentTableContent = ({ studentStatus }: Props) => {
  const [students, setStudents] = useState<Student[]>([])

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const students = await getStudents(studentStatus)
        setStudents(students)
      } catch (error) {
        console.error("Failed to fetch students:", error)
      }
    }

    fetchStudents()
  }, [studentStatus])

  const handleAvailabilitySwitch = async (
    studentId: string,
    availableStatus: boolean
  ) => {
    try {
      await updateStudentProfile(studentId, {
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
        {student.user.firstName} {student.user.lastName}
      </Td>
      <Td>{student.username}</Td>
      <Td>
        <Switch
          variant="green"
          defaultChecked={student.user.isAvailable}
          onChange={(e) => {
            const studentId = student.id
            const availableStatus = e.target.checked
            handleAvailabilitySwitch(studentId, availableStatus)
          }}
        />
      </Td>
      <Td>{student.user.studentProfile.studyTrack.fullName}</Td>
      <Td>
        {student.user.coursesOnStudent.map((course, index) => (
          <Text key={index}>{course.course.name}</Text>
        ))}
      </Td>
      <Td>{student.user.studentProfile.graduationDate ? "Yes" : "No"}</Td>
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
export const GraduatedStudentTableContent = () => {
  const [graduatedStudents, setGraduatedStudents] = useState<Student[]>([])

  useEffect(() => {
    const fetchGraduatedStudents = async () => {
      try {
        const graduatedStudents = await getStudents("GRADUATED")
        setGraduatedStudents(graduatedStudents)
      } catch (error) {
        console.error("Failed to fetch graduated students:", error)
      }
    }

    fetchGraduatedStudents()
  }, [])

  return graduatedStudents.map((student, index) => (
    <Tr key={index}>
      <Td w="10px">
        <Checkbox />
      </Td>
      <Td>{student.id}</Td>
      <Td>
        {student.user.firstName} {student.user.lastName}
      </Td>
      <Td>{student.username}</Td>
      <Td>{student.user.studentProfile.graduationDate ? "Yes" : "No"}</Td>
    </Tr>
  ))
}
