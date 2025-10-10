import { AdminLayout } from "@/layouts/admin"
import { Button, Flex, Heading } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"

import { staffAPI } from "@/services/API/staff"
import { userAPI } from "@/services/API/user"
import { displayErrorToast } from "@/utils/toast-manager"
import { CreateTeacherModal } from "./components/create-teacher-modal"
import { EditTeacherModal } from "./components/edit-confirm-modal"
import type { Teacher } from "./components/teacher-table"
import { TeacherTable } from "./components/teacher-table"

export const Teachers = () => {
  const [openModal, setOpenModal] = useState(false)
  const [editConfirmOpen, setEditConfirmOpen] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null)

  const {
    data: teachers = [],
    isError,
    error,
  } = useQuery({
    queryKey: ["teachers"],
    queryFn: staffAPI.getAll,
    select: (response) => {
      const staffData = response?.data || []
      return staffData
        .filter((group) => group.type === "Teachers")
        .flatMap((group) =>
          group.users.map((u) => ({
            user: {
              role: {
                type: group.type,
                name: "Teacher",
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
    },
    placeholderData: keepPreviousData,
  })

  useEffect(() => {
    if (isError && error) {
      displayErrorToast(error, null, {
        title: "Something went wrong",
        description:
          "Failed to load teachers data. Please refresh the page to try again.",
      })
    }
  }, [isError, error])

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
