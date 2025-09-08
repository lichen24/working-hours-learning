import InspectIcon from "@/assets/admin-inspect-icon.png"
import {
  CourseWiseData,
  StudentApplicationData,
  StudentData,
  StudentProjectData,
  YearWiseData,
} from "@/types/resource-page/response"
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
import { Link } from "@tanstack/react-router"

interface ResourcesTableProps {
  data: CourseWiseData[] | YearWiseData[]
  viewMode: "course" | "year"
  selectedCategories: string[]
  viewProfile: (student: StudentData) => void
}

interface ProjectList {
  projects: StudentProjectData[]
}

interface ApplicationsList {
  applications: StudentApplicationData[]
}

const ListProjects = ({ projects }: ProjectList) => {
  // making copy of projects, dont mutate original list.

  const projectsCopy = [...projects]
  for (
    let amountOfProjects = projectsCopy.length;
    amountOfProjects < 3;
    amountOfProjects++
  ) {
    projectsCopy.push({
      id: String(amountOfProjects),
      name: " -",
    })
  }

  return (
    <>
      {projectsCopy.map((project) => (
        <Td key={project.id}>{project.name}</Td>
      ))}
    </>
  )
}

const ListApplications = ({ applications }: ApplicationsList) => {
  const sortedApplications = [...applications].sort(
    (a, b) => b.priority - a.priority
  )
  for (
    let amountOfApplications = sortedApplications.length;
    amountOfApplications < 3;
    amountOfApplications++
  ) {
    sortedApplications.push({
      id: String(amountOfApplications),
      priority: amountOfApplications,
      status: "",
      project: { id: "-", name: " -" },
    })
  }

  return (
    <>
      {sortedApplications.map((application) => (
        <Td key={application.id}>{application.project.name}</Td>
      ))}
    </>
  )
}

export const ResourcesTable = ({
  data,
  viewMode,
  selectedCategories,
  viewProfile,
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
  let filteredData = data
  if (selectedCategories.length > 0) {
    filteredData = data.filter((item) =>
      selectedCategories.includes(String(item.name))
    )
  }

  return (
    <>
      {filteredData.map((course, groupIndex) => (
        <Box key={groupIndex} mb="8" border="1px" mt="4" borderColor=" #EBEDF0">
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
              {course.name}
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
                border: "1px solid #EBEDF0",
                p: "8px",
                fontSize: "14px",
              },
              "th:last-child, td:last-child": {
                p: "8px",
                fontSize: "14px",
              },
              ...(viewMode === "course" && {
                "th:nth-child(2),td:nth-child(2),th:nth-child(5),td:nth-child(5),th:nth-child(9),td:nth-child(9)":
                  {
                    borderRight: "3px  solid #EBEDF0",
                  },
              }),
              ...(viewMode === "year" && {
                "th:nth-child(2),td:nth-child(2),th:nth-child(6),td:nth-child(6),th:nth-child(9),td:nth-child(9)":
                  {
                    borderRight: "3px  solid #EBEDF0",
                  },
              }),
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
              {course.students.map((student, index) => (
                <Tr key={index}>
                  <Td>{index + 1}</Td>
                  <Td>
                    <Link
                      to={"/admin/students/$studentId"}
                      params={{
                        studentId: student.id,
                      }}
                    >
                      {student.name}
                    </Link>
                  </Td>
                  <ListApplications applications={student.applications} />
                  {viewMode === "year" && (
                    <Td>{student.course?.name || "-"}</Td>
                  )}
                  <ListProjects projects={student.projects} />
                  <Td>{student.note.note}</Td>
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
                      onClick={() => viewProfile(student)}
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
