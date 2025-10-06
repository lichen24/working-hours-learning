import { StaffProfile } from "@/types/staff/response"
import { Box } from "@chakra-ui/react"
import { useSearch } from "@tanstack/react-router"
import { AdminTable } from "../../components/admin-table"
import { TeacherTableContent } from "./teacher-table-content"
import { TeacherTableControls } from "./teacher-table-controls"

interface TeacherTableProps {
  teachers: Teacher[]
  onEditTeacher: (teacher: Teacher) => void
  onCreateTeacher: () => void
}

export interface Teacher {
  user: StaffProfile | null
}

export const TeacherTable = ({
  teachers,
  onEditTeacher,
}: TeacherTableProps) => {
  const search = useSearch({ strict: false })
  const { page = 1, take = 10 } = search
  const offset = (Number(page) - 1) * take

  const headers = [
    { title: "No" },
    { title: "First Name" },
    { title: "Last Name" },
    { title: "Email" },
    { title: "Role" },
    { title: "Actions" },
  ]

  return (
    <Box minWidth="100%">
      <AdminTable
        headers={headers}
        contents={
          <TeacherTableContent
            teachers={teachers}
            onEditTeacher={onEditTeacher}
          />
        }
        controls={<TeacherTableControls />}
        pagination={{
          offset: offset,
          take: take,
          count: teachers.length,
        }}
      />
    </Box>
  )
}
