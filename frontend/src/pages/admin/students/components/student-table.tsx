import { toastBaseConfig } from "@/config/toast"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { studentProfileAPI } from "@/services/API/student-profile"
import { userAPI } from "@/services/API/user"
import { PaginationFilter } from "@/types/pagination/response"
import { StudentStatus } from "@/types/user/enums"
import { Student, StudentAdminResponse } from "@/types/user/response"
import { Box, useToast } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { AdminTable } from "../../components/admin-table"
import { StudentProfileModal } from "../../components/student-profile/student-profile-modal.tsx"
import {
  GraduatedStudentTableContent,
  StudentTableContent,
} from "./student-table-content"
import { TableControls } from "./student-table-controls"

const studentQuery = (
  offset: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["users", offset, take, filters],
  queryFn: () => userAPI.getAllStudents(offset, take, filters),
  placeholderData: keepPreviousData,
})

export const StudentTable = () => {
  const [offset, setOffset] = useState(0)
  const [take, setTake] = useState(10)
  const [filter, setFilter] = useState<PaginationFilter>({
    status: StudentStatus.ACTIVE,
  })
  const toast = useToast()

  const { data: studentResponse } = useQuery<StudentAdminResponse>(
    studentQuery(offset, take, filter)
  )
  const students = studentResponse?.data ?? []
  const count = studentResponse?.count ?? 0
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  // Sorts student table contents by last name or availability when sort icon is clicked
  const handleSort = (header: string) => {
    let sortBy: string
    if (header === "Name") sortBy = "name"
    else if (header === "Available For Project") sortBy = "availability"

    const newSortDir = sortDir === "asc" ? "desc" : "asc"
    setSortDir(newSortDir)
    setFilter((prev) => ({
      ...prev,
      sortBy,
      orderBy: newSortDir,
    }))
    setOffset(0)
  }

  // Change offset to 0 on tab/filter/take change
  useEffect(() => {
    setOffset(0)
  }, [filter, take])

  // The student data that is displayed in the student profile modal
  const [studentData, setStudentData] = useState<Student>()
  const [openProfileModal, setOpenProfileModal] = useState(false)

  // Opens the student profile modal with the clicked student's data
  const viewProfile = (student: Student) => {
    setOpenProfileModal(true)
    setStudentData(student)
  }

  const closeProfile = () => setOpenProfileModal(false)

  // Mark checked students as inactive or graduated
  const [selectedStudents, setSelectedStudents] = useState<string[]>([])
  const [markStudentAs, setMarkStudentAs] = useState<string | null>(null)
  const [openConfirmModal, setOpenConfirmModal] = useState(false)

  // Unselect students and mark as if student table content changes
  useEffect(() => {
    setSelectedStudents([])
    setMarkStudentAs(null)
  }, [filter.status])

  useEffect(() => {
    if (selectedStudents.length === 0 && markStudentAs) {
      setMarkStudentAs(null)
    } else if (selectedStudents.length > 0 && markStudentAs) {
      setOpenConfirmModal(true)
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
      setOpenConfirmModal(false)
    } catch (error) {
      console.error("Failed to mark students as graduate:", error)
    }
  }

  const handleCloseModal = () => {
    setMarkStudentAs(null)
    setOpenConfirmModal(false)
  }

  // Table headers for graduated, active and inactive students
  const headers =
    filter.status === StudentStatus.GRADUATED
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
        checkbox={filter.status !== StudentStatus.GRADUATED}
        headers={headers}
        contents={
          filter.status === StudentStatus.GRADUATED ? (
            <GraduatedStudentTableContent students={students} />
          ) : (
            <StudentTableContent
              students={students}
              selectedStudents={selectedStudents}
              setSelectedStudents={setSelectedStudents}
              viewProfile={viewProfile}
            />
          )
        }
        controls={
          <TableControls
            markStudentAs={markStudentAs}
            setMarkStudentAs={setMarkStudentAs}
            setTake={setTake}
            setFilter={setFilter}
            filter={filter}
          />
        }
        onSort={handleSort}
        pagination={{ offset, take, count, setOffset }}
      />
      {openProfileModal && studentData && (
        <StudentProfileModal
          closeModal={closeProfile}
          studentData={studentData}
        />
      )}

      {/* Confirmation modal for mark student/s as inactive or graduated */}
      {openConfirmModal && (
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
