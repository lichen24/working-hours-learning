import { userAPI } from "@/services/API/user"
import type { PaginationFilter } from "@/types/pagination/response"
import { StudentStatus } from "@/types/user/enums"
import type { StudentAdminResponse } from "@/types/user/response"
import { Box } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { useCallback, useEffect, useMemo, useState } from "react"
import { AdminTable } from "../../components/admin-table"
import { GraduateStudentsModal } from "./graduate-students-modal.tsx"
import {
  GraduatedStudentTableContent,
  StudentTableContent,
} from "./student-table-content"
import { TableControls } from "./student-table-controls"

const studentQuery = (
  page: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["users", page, take, filters],
  queryFn: () => userAPI.getAllStudents({ page, take, ...filters }),
  placeholderData: keepPreviousData,
})

export const StudentTable = () => {
  const navigate = useNavigate()
  const search = useSearch({ from: "/admin/students/" })
  const {
    page = 1,
    take = 10,
    name,
    status,
    courses,
    years,
    sortBy,
    orderBy,
  } = search

  // Extract single status for UI (backend accepts array).
  const currentStatus = status?.[0]
  const statusFilter =
    status?.length && status.length > 0
      ? status
      : [StudentStatus.ACTIVE, StudentStatus.INACTIVE]

  const filter = useMemo(
    () => ({
      ...(name && { name }),
      status: statusFilter,
      ...(courses?.length && { courses }),
      ...(years?.length && { years }),
      ...(sortBy && { sortBy }),
      ...(orderBy && { orderBy }),
    }),
    [name, statusFilter, courses, years, sortBy, orderBy]
  )

  const { data: studentResponse } = useQuery<StudentAdminResponse>(
    studentQuery(page, take, filter)
  )
  const students = studentResponse?.data ?? []
  const count = studentResponse?.count ?? 0
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  // Sorts student table contents by last name or availability when sort icon is clicked
  const handleSort = (header: string) => {
    let newSortBy: string
    if (header === "Name") newSortBy = "name"
    else if (header === "Available For Project") newSortBy = "availability"
    else return

    const newSortDir = sortDir === "asc" ? "desc" : "asc"
    setSortDir(newSortDir)
    navigate({
      to: ".",
      search: { ...search, sortBy: newSortBy, orderBy: newSortDir, page: 1 },
    })
  }

  // Navigation callbacks for filter updates
  const handleStatusChange = useCallback(
    (newStatus?: StudentStatus) => {
      navigate({
        to: ".",
        search: {
          ...search,
          status: newStatus ? [newStatus] : undefined,
          page: 1,
        },
      })
    },
    [navigate, search]
  )

  const handleCoursesChange = useCallback(
    (newCourses: string[] | undefined) => {
      navigate({ to: ".", search: { ...search, courses: newCourses, page: 1 } })
    },
    [navigate, search]
  )

  const handleYearsChange = useCallback(
    (newYears: string[] | undefined) => {
      navigate({ to: ".", search: { ...search, years: newYears, page: 1 } })
    },
    [navigate, search]
  )

  const handleSearch = useCallback(
    (searchName: string | undefined) => {
      navigate({ to: ".", search: { ...search, name: searchName, page: 1 } })
    },
    [navigate, search]
  )

  // Mark checked students as inactive or graduated
  const [selectedStudents, setSelectedStudents] = useState<string[]>([])
  const [markStudentAs, setMarkStudentAs] = useState<string | null>(null)
  const [openGraduateModal, setOpenGraduateModal] = useState(false)

  // Unselect students and mark as if student table content changes
  useEffect(() => {
    setSelectedStudents([])
    setMarkStudentAs(null)
  }, [currentStatus])

  useEffect(() => {
    if (selectedStudents.length === 0 && markStudentAs) {
      setMarkStudentAs(null)
    } else if (selectedStudents.length > 0 && markStudentAs) {
      setOpenGraduateModal(true)
    }
  }, [selectedStudents, markStudentAs])

  const handleCloseModal = () => {
    setMarkStudentAs(null)
    setOpenGraduateModal(false)
  }

  // Table headers for graduated, active and inactive students
  const headers =
    currentStatus === StudentStatus.GRADUATED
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
        checkbox={currentStatus !== StudentStatus.GRADUATED}
        headers={headers}
        contents={
          currentStatus === StudentStatus.GRADUATED ? (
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
            markStudentAs={markStudentAs}
            setMarkStudentAs={setMarkStudentAs}
            status={currentStatus}
            courses={courses}
            years={years}
            searchValue={name}
            onStatusChange={handleStatusChange}
            onCoursesChange={handleCoursesChange}
            onYearsChange={handleYearsChange}
            onSearch={handleSearch}
          />
        }
        onSort={handleSort}
        pagination={{ take, count, page }}
      />

      {/* Confirmation modal for mark student/s as graduated */}
      {openGraduateModal && (
        <GraduateStudentsModal
          closeModal={handleCloseModal}
          selectedStudents={selectedStudents}
          setSelectedStudents={setSelectedStudents}
          setMarkStudentAs={setMarkStudentAs}
        />
      )}
    </Box>
  )
}
