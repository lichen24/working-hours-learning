import { AdminTable } from "../../components/admin-table"
import { useState } from "react"
import {
  StudentTableContent,
  GraduatedStudentTableContent,
} from "./student-table-content"
import { TableControls } from "./student-table-controls"

export const StudentTable = () => {
  const [active, setActive] = useState("Active Students")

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
        active === "Active Students" ? (
          <StudentTableContent studentStatus="ACTIVE" />
        ) : active === "Inactive Students" ? (
          <StudentTableContent studentStatus="INACTIVE" />
        ) : (
          <GraduatedStudentTableContent />
        )
      }
      controls={
        <TableControls studentStatus={active} setStudentStatus={setActive} />
      }
    />
  )
}
