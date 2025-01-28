import { Img, Text, Tr, Td, Flex, Checkbox } from "@chakra-ui/react"
import { useState, useEffect } from "react"
import { getStudents } from "@/services/API/admin-students.ts"
import { Student } from "@/types/admin-student"
import GraduateIcon from "../../../../assets/admin-graduate-icon.png"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"

interface Props {
  studentStatus: string
}

// Table contents for active and inactive students
export const StudentsTableContent = ({ studentStatus }: Props) => {
  const [students, setStudents] = useState<Student[]>([])

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const students = await getStudents(studentStatus)
        console.log(students)
        setStudents(students)
      } catch (error) {
        console.error("Failed to fetch students:", error)
      }
    }

    fetchStudents()
  }, [studentStatus])

  return students.map((student, index) => (
    <Tr key={index}>
      <Td w="10px">
        <Checkbox />
      </Td>
      <Td>{student.id}</Td>
      <Td>
        {student.firstName}
        {student.lastName}
      </Td>
      <Td>{student.email}</Td>
      <Td>{student.isAvailable ? "Yes" : "No"}</Td>
      <Td>{student.studentProfile.studyTrack.fullName}</Td>
      <Td>
        {student.coursesOnStudent.map((course, index) => (
          <Text key={index}>{course.course.name}</Text>
        ))}
      </Td>
      <Td>{student.studentProfile.hasGraduated ? "Yes" : "No"}</Td>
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
export const GraduatedStudentsTableContent = () => {
  const [graduatedStudents, setGraduatedStudents] = useState<Student[]>([])

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const graduatedStudents = await getStudents("GRADUATED")
        console.log(graduatedStudents)
        setGraduatedStudents(graduatedStudents)
      } catch (error) {
        console.error("Failed to fetch graduated students:", error)
      }
    }

    fetchStudents()
  }, [])

  return graduatedStudents.map((student, index) => (
    <Tr key={index}>
      <Td w="10px">
        <Checkbox />
      </Td>
      <Td>{student.id}</Td>
      <Td>
        {student.firstName}
        {student.lastName}
      </Td>
      <Td>{student.email}</Td>
      <Td>{student.studentProfile.hasGraduated ? "Yes" : "No"}</Td>
    </Tr>
  ))
}
