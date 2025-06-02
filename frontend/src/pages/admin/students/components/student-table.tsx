import { userAPI } from "@/services/API/user"
import { StudentStatus } from "@/types/user/enums"
import { Student } from "@/types/user/response"
import { useEffect, useState } from "react"
import { AdminTable } from "../../components/admin-table"
import {
  GraduatedStudentTableContent,
  StudentTableContent,
} from "./student-table-content"
import { TableControls } from "./student-table-controls"

export const StudentTable = () => {
  const [active, setActive] = useState("Active Students")
  const [students, setStudents] = useState<Student[]>([])
  const [sortByAvailability, setSortByAvailability] = useState("asc")
  const [sortByName, setSortByName] = useState("asc")

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const students = await userAPI.getActiveStudents(
          active.includes("Graduated")
            ? StudentStatus.GRADUATED
            : active.includes("Inactive")
              ? StudentStatus.INACTIVE
              : StudentStatus.ACTIVE
        )

        setStudents(students)
      } catch (error) {
        console.error("Failed to fetch students:", error)
      }
    }
    fetchStudents()
  }, [active])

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

  // Table headers for graduated, active and inactive students
  const headers =
    active === "Graduated Students"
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
    <AdminTable
      checkbox={active !== "Graduated Students"}
      headers={headers}
      contents={
        active === "Graduated Students" ? (
          <GraduatedStudentTableContent students={students} />
        ) : (
          <StudentTableContent students={students} />
        )
      }
      controls={
        <TableControls studentStatus={active} setStudentStatus={setActive} />
      }
      onSort={handleSort}
    />
  )
}
