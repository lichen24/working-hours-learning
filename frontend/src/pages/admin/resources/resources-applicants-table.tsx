// src/pages/resources/resources-applicants-table.tsx
import { Box, Heading } from "@chakra-ui/react"
import { ExtendedApplicant } from "@/types/profile"

interface ApplicantsTableProps {
  title: string
  items: ExtendedApplicant[]
  headers: { title: string; width?: string }[]
}

export const ApplicantsTable = ({ title, items }: ApplicantsTableProps) => {
  return (
    <Box mb="32px">
      <Heading fontSize="lg" mb="8px">
        {title}
      </Heading>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th
              rowSpan={2}
              style={{ border: "1px solid #ccc", padding: "8px" }}
            >
              No
            </th>
            <th
              rowSpan={2}
              style={{ border: "1px solid #ccc", padding: "8px" }}
            >
              Name
            </th>
            <th
              colSpan={3}
              style={{ border: "1px solid #ccc", padding: "8px" }}
            >
              Application Submitted by Student
            </th>
            <th
              colSpan={3}
              style={{
                border: "1px solid #ccc",
                padding: "8px",
                paddingLeft: "16px",
              }}
            >
              Current Project Status
            </th>
            <th
              rowSpan={2}
              style={{ border: "1px solid #ccc", padding: "8px" }}
            >
              Notes
            </th>
          </tr>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Primary
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Secondary
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Tertiary
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Project 1
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Project 2
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Project 3
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((applicant, idx) => (
            <tr key={applicant.id} style={{ borderBottom: "1px solid #ccc" }}>
              <td style={{ borderRight: "1px solid #ccc", padding: "8px" }}>
                {idx + 1}
              </td>
              <td style={{ borderRight: "1px solid #ccc", padding: "8px" }}>
                {applicant.firstName} {applicant.lastName}
              </td>
              <td style={{ borderRight: "1px solid #ccc", padding: "8px" }}>
                {applicant.primary}
              </td>
              <td style={{ borderRight: "1px solid #ccc", padding: "8px" }}>
                {applicant.secondary}
              </td>
              <td style={{ borderRight: "1px solid #ccc", padding: "8px" }}>
                {applicant.tertiary}
              </td>
              <td
                style={{
                  borderRight: "1px solid #ccc",
                  padding: "8px",
                  paddingLeft: "16px",
                }}
              >
                {applicant.project1}
              </td>
              <td style={{ borderRight: "1px solid #ccc", padding: "8px" }}>
                {applicant.project2}
              </td>
              <td style={{ borderRight: "1px solid #ccc", padding: "8px" }}>
                {applicant.project3}
              </td>
              <td style={{ padding: "8px" }}>{applicant.notes || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  )
}
