import { Box, Heading } from "@chakra-ui/react"
import { AdminTable } from "../components/admin-table"
import { ExtendedApplicant } from "@/types/profile"

interface ApplicantsTableProps {
  title: string
  items: ExtendedApplicant[]
  headers: { title: string; width?: string }[]
}

export const ApplicantsTable = ({
  title,
  items,
  headers,
}: ApplicantsTableProps) => {
  const tableRows = items.map((applicant, idx) => (
    <tr key={applicant.id}>
      <td>{idx + 1}</td>
      <td>
        {applicant.firstName} {applicant.lastName}
      </td>
      <td>{applicant.primary}</td>
      <td>{applicant.secondary}</td>
      <td>{applicant.tertiary}</td>
      <td>{applicant.project1}</td>
      <td>{applicant.project2}</td>
      <td>{applicant.project3}</td>
      <td>{applicant.notes || "N/A"}</td>
    </tr>
  ))
  return (
    <Box mb="32px">
      <Heading fontSize="lg" mb="8px">
        {title}
      </Heading>
      <AdminTable headers={headers} contents={tableRows} controls={null} />
    </Box>
  )
}
