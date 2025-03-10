import { Box, Heading, Table, Thead, Tbody, Tr, Th, Td } from "@chakra-ui/react"
import { ExtendedApplicant } from "@/types/profile"

interface GridProps {
  groupedApplicants: { title: string; items: ExtendedApplicant[] }[]
  headers: { title: string; width?: string }[]
  viewMode: "course" | "year"
}

export const Grid = ({ groupedApplicants, headers, viewMode }: GridProps) => {
  return (
    <>
      {groupedApplicants.map((group, idx) => (
        <Box key={idx} mb="32px" w="100%">
          <Heading fontSize="xl" mb="4" p="7">
            {group.title}
          </Heading>
          <Table variant="striped" colorScheme="gray" size="md" w="100%">
            <Thead>
              <Tr>
                {headers.map((header, idx2) => (
                  <Th key={idx2} width={header.width}>
                    {header.title}
                  </Th>
                ))}
              </Tr>
            </Thead>
            <Tbody>
              {group.items.map((applicant, idx3) => (
                <Tr key={applicant.id}>
                  <Td>{idx3 + 1}</Td>
                  <Td>
                    {applicant.firstName} {applicant.lastName}
                  </Td>
                  <Td>{applicant.primary}</Td>
                  <Td>{applicant.secondary}</Td>
                  <Td>{applicant.tertiary}</Td>
                  {viewMode === "year" && <Td>{applicant.course || "-"}</Td>}
                  <Td>{applicant.project1}</Td>
                  <Td>{applicant.project2}</Td>
                  <Td>{applicant.project3}</Td>
                  <Td>{applicant.notes || "N/A"}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      ))}
    </>
  )
}
