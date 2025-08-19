import { AdminLayout } from "@/layouts/admin"
import { Button, Flex, Heading } from "@chakra-ui/react"
import { useEffect, useState } from "react"

import { staffAPI } from "@/services/API/staff"
import { userAPI } from "@/services/API/user"
import { StaffRole } from "@/types/staff/enums"
import { CreateTeacherModal } from "./components/create-teacher-modal"
import { EditTeacherModal } from "./components/edit-confirm-modal"
import { Teacher, TeacherTable } from "./components/teacher-table"

export const Teachers = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [openModal, setOpenModal] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null)
  const [editConfirmOpen, setEditConfirmOpen] = useState(false)
  const fetchTeachers = async () => {
    const staff = await staffAPI.getAll()
    if (staff && staff[StaffRole.TEACHER]) {
      setTeachers(staff[StaffRole.TEACHER])
    } else {
      setTeachers([])
    }
  }

  useEffect(() => {
    fetchTeachers()
  }, [])

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" w="100%">
        <Flex justifyContent="space-between">
          <Heading p="7"> Teachers </Heading>
          <Button w="200px" h="50px" my="5" onClick={() => setOpenModal(true)}>
            Create Teacher
          </Button>
          {openModal && (
            <>
              <CreateTeacherModal
                isOpen={openModal}
                teacher={selectedTeacher}
                onClose={() => {
                  setOpenModal(false)
                  setSelectedTeacher(null)
                }}
                onSave={async (payload) => {
                  setOpenModal(false)
                  if (selectedTeacher) {
                    setEditConfirmOpen(true)
                  } else {
                    // Create new teacher
                    await userAPI.createTeacher(payload)
                    await fetchTeachers()
                    setOpenModal(false)
                    setSelectedTeacher(null)
                  }
                }}
              />
            </>
          )}
        </Flex>
        <EditTeacherModal
          isOpen={editConfirmOpen}
          onClose={() => {
            setEditConfirmOpen(false)
            setSelectedTeacher(null)
          }}
          onEdit={async () => {
            await fetchTeachers()
            setEditConfirmOpen(false)
            setSelectedTeacher(null)
          }}
        />

        <Flex>
          <TeacherTable
            teachers={teachers}
            onEditTeacher={(teacher) => {
              setSelectedTeacher(teacher)
              setOpenModal(true)
            }}
            onCreateTeacher={() => {
              setSelectedTeacher(null)
              setOpenModal(true)
            }}
          />
        </Flex>
      </Flex>
    </AdminLayout>
  )
}
