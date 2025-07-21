import { toastBaseConfig } from "@/config/toast"
import { useAuth } from "@/hooks/use-auth"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { studentProfileAPI } from "@/services/API/student-profile"
import { userAPI } from "@/services/API/user"
import { StudentStatus } from "@/types/user/enums"
import { Student } from "@/types/user/response"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box, useToast } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { AdminTable } from "../../components/admin-table"
import {
  GraduatedStudentTableContent,
  StudentTableContent,
} from "./student-table-content"
import { TableControls } from "./student-table-controls"

export const StudentTable = () => {
  const toast = useToast()
  const { user } = useAuth()
  const [status, setStatus] = useState<StudentStatus>(StudentStatus.ACTIVE)
  const [students, setStudents] = useState<Student[]>([])
  const [sortByAvailability, setSortByAvailability] = useState<"asc" | "desc">(
    "asc"
  )
  const [sortByName, setSortByName] = useState<"asc" | "desc">("asc")

  useEffect(() => {
    const loadData = async () => {
      try {
        const students = await userAPI.getActiveStudents(status)
        setStudents(students)
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load student data, please refresh the page to try again",
        })
      }
    }
    if (user) loadData()
  }, [status])

  // Sorts student table contents by last name or availability when sort icon is clicked
  const handleSort = (header: string) => {
    const sortedStudents = [...students]

    if (header === "Name") {
      sortedStudents.sort((a, b) => {
        const lastA = a.user?.lastName ?? ""
        const lastB = b.user?.lastName ?? ""

        return sortByName === "asc"
          ? lastA.localeCompare(lastB)
          : lastB.localeCompare(lastA)
      })

      setSortByName(sortByName === "asc" ? "desc" : "asc")
    }

    if (header === "Available For Project") {
      sortedStudents.sort((a, b) => {
        return sortByAvailability === "asc"
          ? Number(a.user?.isAvailable) - Number(b.user?.isAvailable)
          : Number(b.user?.isAvailable) - Number(a.user?.isAvailable)
      })

      setSortByAvailability(sortByAvailability === "asc" ? "desc" : "asc")
    }
    setStudents(sortedStudents)
  }

  // Mark checked students as inactive or graduated
  const [selectedStudents, setSelectedStudents] = useState<string[]>([])
  const [markStudentAs, setMarkStudentAs] = useState<string | null>(null)
  const [openModal, setOpenModal] = useState(false)

  // Unselect students and mark as if student table content changes
  useEffect(() => {
    setSelectedStudents([])
    setMarkStudentAs(null)
  }, [status])

  useEffect(() => {
    if (selectedStudents.length === 0 && markStudentAs) {
      setMarkStudentAs(null)
    } else if (selectedStudents.length > 0 && markStudentAs) {
      setOpenModal(true)
    }
  }, [selectedStudents, markStudentAs])

  // TODO: Add mark student/s as inactive/active when added to backend
  const markStudentsAsGraduate = async () => {
    try {
      await studentProfileAPI.updateGraduations({
        graduationDate: new Date(),
        users: selectedStudents,
      })

      toast({
        ...toastBaseConfig,
        title: "Student/s marked as graduate",
        description: "Selected student/s have been marked as graduate",
        status: "success",
      })
      setSelectedStudents([])
      setMarkStudentAs(null)
      setOpenModal(false)
    } catch (error) {
      console.error("Failed to mark students as graduate:", error)
    }
  }

  const handleCloseModal = () => {
    setMarkStudentAs(null)
    setOpenModal(false)
  }

  // Table headers for graduated, active and inactive students
  const headers =
    status === StudentStatus.GRADUATED
      ? [
          { title: "No" },
          { title: "Name", icon: true },
          { title: "Email address" },
          { title: "Studied" },
          { title: "Graduated" },
        ]
      : [
          { title: "No" },
          { title: "Name", icon: true },
          { title: "Email address" },
          { title: "Available For Project", icon: true },
          { title: "Studying" },
          { title: "Course" },
          { title: "Graduated" },
          { title: "Action" },
        ]

  return (
    <Box>
      <AdminTable
        checkbox={status !== StudentStatus.GRADUATED}
        headers={headers}
        contents={
          status === StudentStatus.GRADUATED ? (
            <GraduatedStudentTableContent students={students} />
          ) : (
            <StudentTableContent
              students={students}
              selectedStudents={selectedStudents}
              setSelectedStudents={setSelectedStudents}
            />
          )
        }
        controls={
          <TableControls
            studentStatus={status}
            setStudentStatus={setStatus}
            markStudentAs={markStudentAs}
            setMarkStudentAs={setMarkStudentAs}
          />
        }
        onSort={handleSort}
      />

      {/* Confirmation modal for mark student/s as inactive or graduated */}
      {openModal && (
        <ConfirmationModal
          closeModal={handleCloseModal}
          onSave={markStudentsAsGraduate}
          title="Status Mark"
          action={"mark selected student/s to " + markStudentAs}
        />
      )}
    </Box>
  )
}
