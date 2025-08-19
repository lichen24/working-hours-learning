import { StaffProfile } from "@/types/staff/response"
import { Privilege } from "@/types/user/enums"
import { Box } from "@chakra-ui/react"
import { useState } from "react"
import { AdminTable } from "../../components/admin-table"
import { TeacherTableContent } from "./teacher-table-content"
import { TeacherTableControls } from "./teacher-table-controls"

interface TeacherTableProps {
  teachers: Teacher[]
  onEditTeacher: (teacher: Teacher) => void
  onCreateTeacher: () => void
}

export interface Teacher {
  privilege: Privilege
  lastLogin: Date
  user: StaffProfile | null
}

export const TeacherTable = ({
  teachers,
  onEditTeacher,
}: TeacherTableProps) => {
  const [take, setTake] = useState(10)
  const [offset, setOffset] = useState(0)

  const headers = [
    { title: "No" },
    { title: "First Name" },
    { title: "Last Name" },
    { title: "Email" },
    { title: "Role" },
    { title: "Actions" },
  ]

  return (
    <Box>
      <AdminTable
        headers={headers}
        contents={
          <TeacherTableContent
            teachers={teachers}
            onEditTeacher={onEditTeacher}
          />
        }
        controls={<TeacherTableControls setTake={setTake} />}
        pagination={{
          offset: offset,
          take: take,
          count: teachers.length,
          setOffset: setOffset,
        }}
      />
    </Box>
  )
}
