import InspectIcon from "@/assets/admin-inspect-icon.png"
import { ExtendedApplicant } from "@/types/user/response"
import {
  Box,
  Flex,
  Heading,
  IconButton,
  Img,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react"

interface ResourcesTableProps {
  groupedApplicants: { title: string; items: ExtendedApplicant[] }[]
  viewMode: "course" | "year"
}

export const ResourcesTable = ({
  groupedApplicants,
  viewMode,
}: ResourcesTableProps) => {
  const headers =
    viewMode === "year"
      ? [
          "No",
          "Name",
          "Primary",
          "Secondary",
          "Tertiary",
          "Course",
          "Project 1",
          "Project 2",
          "Project 3",
          "Notes",
        ]
      : [
          "No",
          "Name",
          "Primary",
          "Secondary",
          "Tertiary",
          "Project 1",
          "Project 2",
          "Project 3",
          "Notes",
        ]

  return (
    <>
      {groupedApplicants.map((group, groupIndex) => (
        <Box key={groupIndex} mb="8" borderRadius="8px" p="4">
          <Box bg="#F8F9FA">
            <Heading
              as="h3"
              fontSize="14px"
              size="sm"
              mb="2"
              color="#847B8B"
              bg="#F8F9FA"
              h="53px"
              ml="35px"
              paddingTop="16px"
            >
              {group.title}
            </Heading>
          </Box>

          <Flex justifyContent="center" gap="10%" ml="20%" mr="5%">
            <Flex
              bg="#F8F9FA"
              h="40px"
              justifyContent="center"
              alignItems="center"
              w="40%"
              maxW="400px"
            >
              <Text fontWeight={400} fontSize="14px" color="#847B8B">
                Application Submitted By Student
              </Text>
            </Flex>

            <Flex
              bg="#F8F9FA"
              h="40px"
              justifyContent="center"
              alignItems="center"
              w="60%"
              maxW="500px"
            >
              <Text fontWeight={400} fontSize="14px" color="#847B8B">
                Current Project Status{" "}
              </Text>
            </Flex>
          </Flex>

          <Table
            variant="simple"
            size="md"
            width="100%"
            sx={{
              "th:not(:last-child), td:not(:last-child)": {
                borderRight: "1px solid #EBEDF0",
                borderTop: "1px solid #EBEDF0",
                p: "8px",
                fontSize: "14px",
              },
              "th:last-child, td:last-child": {
                p: "8px",
                fontSize: "14px",
              },
            }}
          >
            <Thead bg="#F8F9FA">
              <Tr>
                {headers.map((header, idx) => (
                  <Th
                    key={idx}
                    fontWeight="400"
                    fontSize="14px"
                    lineHeight="21px"
                    textTransform="none"
                    color="#847B8B"
                  >
                    {header}
                  </Th>
                ))}
                <Th color="#847B8B" />
              </Tr>
            </Thead>
            <Tbody bg="#F8F9FA">
              {group.items.map((applicant, index) => (
                <Tr key={applicant.id}>
                  <Td>{index + 1}</Td>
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
                  <Td>{applicant.notes}</Td>
                  <Td w="40px">
                    <IconButton
                      aria-label="View Profile"
                      size="sm"
                      variant="outline"
                      border="none"
                      color="#2B2E48"
                      _hover={{ bg: "transparent" }}
                      _focus={{
                        bg: "transparent",
                        boxShadow: "none",
                        outline: "none",
                      }}
                      _active={{
                        bg: "transparent",
                        boxShadow: "none",
                        outline: "none",
                      }}
                      icon={
                        <Img
                          src={InspectIcon}
                          alt="Inspect student icon"
                          h="20px"
                          w="20px"
                        />
                      }
                    />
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
