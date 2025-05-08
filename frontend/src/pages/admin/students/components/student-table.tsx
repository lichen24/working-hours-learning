import { AdminTable } from "../../components/admin-table"
import { useState, useEffect } from "react"
import {
  StudentTableContent,
  GraduatedStudentTableContent,
} from "./student-table-content"
import { TableControls } from "./student-table-controls"
import { getStudents } from "@/services/API/admin"
import { Student } from "@/types/admin"

export const StudentTable = () => {
  const [active, setActive] = useState("Active Students")
  const [students, setStudents] = useState<Student[]>([])
  const [sortByAvailability, setSortByAvailability] = useState("asc")
  const [sortByName, setSortByName] = useState("asc")

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const students = await getStudents(
          active.includes("Graduated")
            ? "GRADUATED"
            : active.includes("Inactive")
              ? "INACTIVE"
              : "ACTIVE"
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
    let sortedStudents = [...students]

    if (header === "Name") {
      sortedStudents.sort((a, b) => {
        return sortByName === "asc"
          ? a.user.lastName.localeCompare(b.user.lastName)
          : b.user.lastName.localeCompare(a.user.lastName)
      })

      setSortByName(sortByName === "asc" ? "desc" : "asc")
    }

    if (header === "Available For Project") {
      sortedStudents.sort((a, b) => {
        return sortByAvailability === "asc"
          ? Number(a.user.isAvailable) - Number(b.user.isAvailable)
          : Number(b.user.isAvailable) - Number(a.user.isAvailable)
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
