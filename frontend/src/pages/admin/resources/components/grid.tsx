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
        <Box key={idx} mb="32px" w="100%" bg="gray.50" borderRadius="md" p="4">
          <Heading
            fontSize="lg"
            mb="4"
            px="4"
            py="2"
            bg="gray.100"
            color="gray.600"
          >
            {group.title}
          </Heading>
          <Table variant="unstyled" size="md" w="100%" bg="white">
            <Thead>
              <Tr bg="gray.100">
                {headers.map((header, idx2) => (
                  <Th
                    key={idx2}
                    width={header.width}
                    fontSize="sm"
                    color="gray.600"
                    p="3"
                    border="1px solid"
                    borderColor="gray.500"
                  >
                    {header.title}
                  </Th>
                ))}
              </Tr>
            </Thead>
            <Tbody>
              {group.items.map((applicant, idx3) => (
                <Tr key={applicant.id} fontSize="sm" color="gray.600">
                  <Td p="3" border="1px solid" borderColor="gray.500">
                    {idx3 + 1}
                  </Td>
                  <Td p="3" border="1px solid" borderColor="gray.500">
                    {applicant.firstName} {applicant.lastName}
                  </Td>
                  <Td p="3" border="1px solid" borderColor="gray.500">
                    {applicant.primary}
                  </Td>
                  <Td p="3" border="1px solid" borderColor="gray.500">
                    {applicant.secondary}
                  </Td>
                  <Td p="3" border="1px solid" borderColor="gray.500">
                    {applicant.tertiary}
                  </Td>
                  {viewMode === "year" && (
                    <Td p="3" border="1px solid" borderColor="gray.500">
                      {applicant.course || "-"}
                    </Td>
                  )}
                  <Td p="3" border="1px solid" borderColor="gray.500">
                    {applicant.project1}
                  </Td>
                  <Td p="3" border="1px solid" borderColor="gray.500">
                    {applicant.project2}
                  </Td>
                  <Td p="3" border="1px solid" borderColor="gray.500">
                    {applicant.project3}
                  </Td>
                  <Td p="3" border="1px solid" borderColor="gray.500">
                    {applicant.notes || "N/A"}
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      ))}
    </>
  )
}
