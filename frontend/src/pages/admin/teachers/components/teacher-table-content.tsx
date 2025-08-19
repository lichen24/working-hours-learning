import { IconButton, Td, Tr } from "@chakra-ui/react"
import { FiEdit } from "react-icons/fi"
import { Teacher } from "./teacher-table"

interface TeacherTableContentProps {
  teachers: Teacher[]
  onEditTeacher: (teacher: Teacher) => void
}

export const TeacherTableContent = ({
  teachers,
  onEditTeacher,
}: TeacherTableContentProps) => {
  if (!teachers.length) {
    return (
      <Tr>
        <Td colSpan={6} textAlign="center">
          No teachers found.
        </Td>
      </Tr>
    )
  }

  return (
    <>
      {teachers.map((teacher, index) => {
        const user = teacher.user
        return (
          <Tr key={teacher.user?.id || index}>
            <Td>{index + 1}</Td>
            <Td>{user?.firstName || "-"}</Td>
            <Td>{user?.lastName || "-"}</Td>
            <Td>{user?.account.username || "-"}</Td>
            <Td>Teacher</Td>
            <Td>
              <IconButton
                aria-label="Edit"
                icon={<FiEdit />}
                variant="ghost"
                colorScheme="green"
                mr={2}
                onClick={() => onEditTeacher(teacher)}
              />
            </Td>
          </Tr>
        )
      })}
    </>
  )
}
