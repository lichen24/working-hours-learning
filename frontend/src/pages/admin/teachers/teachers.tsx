import { AdminLayout } from "@/layouts/admin"
import { Button, Flex, Heading } from "@chakra-ui/react"
import { useEffect, useState } from "react"

import { staffAPI } from "@/services/API/staff"
import { userAPI } from "@/services/API/user"
import { CreateTeacherModal } from "./components/create-teacher-modal"
import { EditTeacherModal } from "./components/edit-confirm-modal"
import { Teacher, TeacherTable } from "./components/teacher-table"

export const Teachers = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [openModal, setOpenModal] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null)
  const [editConfirmOpen, setEditConfirmOpen] = useState(false)

  const fetchTeachers = async () => {
    try {
      const response = await staffAPI.getAll()
      const staffData = response?.data || []
      console.log(staffData)

      const teacherUsers: Teacher[] = staffData
        .filter((group) => group.type === "Teachers")
        .flatMap((group) =>
          group.users.map((u) => ({
            user: {
              role: {
                type: group.type,
                name: "Teacher", // ensure this is a string
              },
              user: {
                account: {
                  username: u.user.account.username,
                  privilege: u.user.account.privilege,
                },
                id: u.user.id,
                firstName: u.user.firstName,
                lastName: u.user.lastName,
                discordUsername: u.user.discordUsername,
                linkedInLink: u.user.linkedInLink,
              },
            },
          }))
        )

      console.log("teacherusers: ", teacherUsers)
      setTeachers(teacherUsers)
    } catch (err) {
      console.error("Failed to fetch teachers:", err)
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
          <Heading p="7">Teachers</Heading>
          <Button w="200px" h="50px" my="5" onClick={() => setOpenModal(true)}>
            Create Teacher
          </Button>

          {openModal && (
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
                  await userAPI.createTeacher(payload)
                  await fetchTeachers()
                  setSelectedTeacher(null)
                }
              }}
            />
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
